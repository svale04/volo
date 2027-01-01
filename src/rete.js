/* Collegamento TV-telefoni su server MQTT pubblici. Nasce da quello della tombola:
   ognuno pubblica il proprio stato "retained", la TV sta su tutti i server, il telefono sul primo che risponde. */
const SERVER = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const PREFISSO = 'volo-svale-104-v1/';
const LUNGO = 8000;

/* ?srv=ws://localhost:PORTA,... serve solo alle prove */
function server() {
  const q = /[?&]srv=([^&#]+)/.exec(location.search);
  if (!q) return SERVER;
  const u = decodeURIComponent(q[1]).split(',').filter(x => /^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(x));
  return u.length ? u : SERVER;
}
export const codiceNuovo = () => { const a = 'abcdefghijkmnpqrstuvwxyz23456789', r = new Uint8Array(16); crypto.getRandomValues(r); return Array.from(r, x => a[x % 32]).join(''); };
export const codiceValido = c => /^[a-z0-9]{16}$/.test(c);
const rid = n => Math.random().toString(36).slice(2, 2 + n);

function apri(url, base, ascolta, mio, onMsg, onStato) {
  const c = window.mqtt.connect(url, {
    clientId: 'vs104_' + rid(8) + rid(4), clean: true, keepalive: 20, reconnectPeriod: 1200, connectTimeout: 8000,
    will: { topic: base + mio, payload: '', retain: true, qos: 1 },      /* se uno sparisce, sul server non resta niente di suo */
  });
  c.on('connect', () => { c.subscribe(ascolta.map(x => base + x), { qos: 1 }); onStato(true, c); });
  ['reconnect', 'offline', 'close', 'error'].forEach(ev => c.on(ev, () => onStato(false, c)));
  c.on('message', (t, buf, pk) => { const s = buf.toString(); if (s.length > LUNGO) return; let o = null; if (s) { try { o = JSON.parse(s); } catch (e) { return; } if (!o || typeof o !== 'object') return; } /* un'eccezione qui fermerebbe la lettura di tutti i messaggi dopo */
    try { onMsg(url, t.slice(base.length), o, s, !!(pk && pk.retain)); } catch (e) { console.warn('Messaggio scartato', t, e && e.message); } });
  return c;
}
/* Al risveglio il collegamento può essere morto senza saperlo: si chiude e si rifà subito */
function sveglia(c) {
  try {
    if (c.connected && c.stream) { c.once('close', () => setTimeout(() => { try { if (!c.connected) c.reconnect(); } catch (e) {} }, 30)); c.stream.destroy(); } else c.reconnect();
  } catch (e) {}
}
/* Manda solo se il TESTO è cambiato: gli oggetti vengono modificati sul posto e confrontarli inganna */
function mittente(pubblica) {
  const ultimo = {};
  return {
    manda(canale, o) {
      const s = JSON.stringify(o); if (ultimo[canale] && ultimo[canale].s === s) return false;
      const testo = s.slice(0, -1) + (s.length > 2 ? ',' : '') + '"ts":' + Date.now() + '}';
      if (testo.length > LUNGO) { console.error('messaggio troppo lungo', canale, testo.length); return false; }
      ultimo[canale] = { s, testo }; pubblica(canale, testo); return true;
    },
    ripeti(solo, canale) { for (const k in ultimo) if (!canale || k === canale) pubblica(k, ultimo[k].testo, solo); },
    scorda(canale) { delete ultimo[canale]; }, canali: () => Object.keys(ultimo),
  };
}

export function reteTV(codice, { onTelefono, onStato }) {
  const base = PREFISSO + codice + '/', visti = new Map();       /* pid -> Map(server -> messaggio) */
  const pub = (canale, testo, solo) => link.forEach(c => { if (c.connected && (!solo || solo === c)) c.publish(base + canale, testo, { retain: true, qos: 1 }); });
  const m = mittente(pub);
  const testo = x => x === undefined || typeof x === 'string';
  const onMsg = (url, t, o, s, vecchio) => {
    const id = t.slice(2); if (t.slice(0, 2) !== 'p/' || !/^[a-z0-9]{6}$/.test(id)) return;
    let v = visti.get(id); if (!v) visti.set(id, v = new Map());
    const prima = v.get(url);
    if (!o) { if (!prima) return; v.delete(url); if (!v.size) onTelefono(id, null); return; }
    if (typeof o.ts !== 'number' || !testo(o.n) || !testo(o.e)) return;
    if (prima && prima.testo === s) { onTelefono(id, undefined, o); return; }
    const recente = [...v.values()].every(x => x.ts <= o.ts);
    v.set(url, { ts: o.ts, testo: s }); if (recente) onTelefono(id, o, null, vecchio);
  };
  const link = server().map(u => apri(u, base, ['p/+'], 'h/all', onMsg, (ok, c) => { if (ok) m.ripeti(c); onStato(link ? link.filter(x => x.connected).length : 0); }));
  let giri = 0; const batti = setInterval(() => m.ripeti(null, ++giri % 5 ? 'h/all' : ''), 5000);     /* battito: così i telefoni sanno se la TV c'è */
  return {
    molla() { clearInterval(batti); link.forEach(c => c.end()); },      /* se ne va in silenzio: un'altra scheda ha preso il comando */
    tutti: o => m.manda('h/all', o), uno: (id, o) => m.manda('h/' + id, o),
    dimentica(id) { m.scorda('h/' + id); visti.delete(id); ['h/', 'p/'].forEach(x => pub(x + id, '')); },
    collegati: () => link.filter(c => c.connected).length, sveglia: () => link.forEach(sveglia),
    chiudi() { clearInterval(batti); const k = m.canali(); k.forEach(x => pub(x, x === 'h/all' ? '{"ph":"chiuso"}' : '')); setTimeout(() => link.forEach(c => c.end()), 400); },
  };
}

export function reteTelefono(codice, id, { onTutti, onMio, onStato }) {
  const base = PREFISSO + codice + '/', su = server(); let c = null, i = Math.max(0, +(sessionStorage.getItem('vs.srv') || 0)) % su.length, t1 = 0, sentito = 0, vivo = 0, w = 0, chiuso = false;
  const m = mittente((canale, testo) => { if (c && c.connected) c.publish(base + canale, testo, { retain: true, qos: 1 }); });
  function prova() {
    if (chiuso) return; if (c) { try { c.end(true); } catch (e) {} }
    sentito = 0; vivo = Date.now(); const io = i % su.length;
    const k = c = apri(su[io], base, ['h/all', 'h/' + id], 'p/' + id, (url, t, o, s, vecchio) => {
      if (k !== c || !o) return; if (!vecchio) { sentito = vivo = Date.now(); sessionStorage.setItem('vs.srv', io); }      /* i messaggi conservati dal server non provano che la TV ci sia */
      if (t === 'h/all') onTutti(o); else onMio(o);
    }, ok => { if (k !== c) return; clearTimeout(t1); onStato(ok);
      if (ok) { m.ripeti(); t1 = setTimeout(() => { if (k === c && !sentito) prossimo(); }, 6000); } });
    t1 = setTimeout(() => { if (k === c && !c.connected) prossimo(); }, 9000);
  }
  const prossimo = () => { i++; prova(); };
  prova();
  /* la TV batte ogni 5 secondi su tutti i server: se qui tace da 12, si prova il server dopo */
  const veglia = setInterval(() => { if (!document.hidden && Date.now() - vivo > 12000) prossimo(); }, 1000);
  return {
    molla() { chiuso = true; clearTimeout(t1); clearInterval(veglia); try { c.end(); } catch (e) {} },
    manda: o => m.manda('p/' + id, o), battito: () => m.ripeti(), collegato: () => !!(c && c.connected),
    sveglia() { const n = Date.now(); vivo = n; if (n - w < 3000) return; w = n; sveglia(c); },
    chiudi() { chiuso = true; clearTimeout(t1); clearInterval(veglia); try { c.publish(base + 'p/' + id, '', { retain: true, qos: 1 }); c.end(); } catch (e) {} },
  };
}
