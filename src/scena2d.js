/* Scena di riserva: canvas 2D, pochissimo lavoro. Serve se WebGL non parte o se la TV non ce la fa. */
const CIELI = [['#2f6fa8', '#a9cbe0', '#e9e3cf', '#3d6a7c'], ['#2464a3', '#86b6d8', '#dfe7e6', '#5f7f55'], ['#2b3557', '#b5623f', '#f0b163', '#3a3140'], ['#05070d', '#131b2b', '#2a3549', '#070b12'], ['#324569', '#c98c76', '#f4d3a1', '#4a5660']];
export async function creaScena({ canvas, onLivello }) {
  const c = canvas.getContext('2d'); let W = 0, H = 0, tr = 0, st = { quota: 0.7, danno: 0, allinea: 0, avvicina: 0, fase: 'lobby' }, vivo = true, lampo = 0, scossa = 0, y = 0.4, facce = [], t0 = 0, raf = 0, finale = '';
  const nub = Array.from({ length: 9 }, (_, i) => ({ x: Math.random(), y: 0.12 + 0.7 * Math.random(), s: 0.5 + Math.random(), k: i })), pezzi = [], fumo = [];
  let sfondo = null;
  function ridimensiona() { const r = canvas.getBoundingClientRect(), k = Math.min(1, 960 / (r.width || 1)); W = canvas.width = Math.max(2, Math.round(r.width * k)); H = canvas.height = Math.max(2, Math.round(r.height * k)); dipingi(); }
  function dipingi() { sfondo = document.createElement('canvas'); sfondo.width = W; sfondo.height = H; const g = sfondo.getContext('2d'), q = CIELI[tr], a = g.createLinearGradient(0, 0, 0, H * 0.78); a.addColorStop(0, q[0]); a.addColorStop(0.7, q[1]); a.addColorStop(1, q[2]); g.fillStyle = a; g.fillRect(0, 0, W, H);
    const m = g.createLinearGradient(0, H * 0.78, 0, H); m.addColorStop(0, q[2]); m.addColorStop(0.15, q[3]); m.addColorStop(1, '#0b1418'); g.fillStyle = m; g.fillRect(0, H * 0.78, W, H); }
  function aereo(k) {
    c.fillStyle = tr === 3 ? '#7d8896' : '#e8e9e6'; c.beginPath(); c.moveTo(-1.1 * k, -0.03 * k); c.quadraticCurveTo(-0.9 * k, -0.1 * k, 0.72 * k, -0.11 * k); c.quadraticCurveTo(1.02 * k, -0.08 * k, 1.06 * k, 0.02 * k); c.quadraticCurveTo(0.95 * k, 0.1 * k, 0.6 * k, 0.1 * k); c.lineTo(-0.6 * k, 0.09 * k); c.closePath(); c.fill();
    c.fillStyle = '#1d3b57'; c.beginPath(); c.moveTo(-1.1 * k, -0.04 * k); c.lineTo(-1.22 * k, -0.42 * k); c.lineTo(-1.02 * k, -0.42 * k); c.lineTo(-0.72 * k, -0.08 * k); c.closePath(); c.fill();
    c.fillStyle = '#1b2733'; c.beginPath(); c.moveTo(0.84 * k, -0.075 * k); c.lineTo(0.98 * k, -0.035 * k); c.lineTo(0.84 * k, -0.03 * k); c.closePath(); c.fill();
    c.font = Math.round(k * 0.1) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < 10; i++) { const x = (0.66 - i * 0.125) * k; c.fillStyle = '#16222d'; c.fillRect(x - 0.045 * k, -0.065 * k, 0.09 * k, 0.1 * k); const f = facce[i]; if (f && f.stato === 'a') { c.fillStyle = '#000'; c.fillText(f.e, x, -0.01 * k); } }
    c.fillStyle = tr === 3 ? '#5c6672' : '#b9bfc2'; c.beginPath(); c.moveTo(0.22 * k, 0.05 * k); c.lineTo(-0.2 * k, 0.05 * k); c.lineTo(-0.66 * k, 0.36 * k); c.lineTo(-0.5 * k, 0.37 * k); c.closePath(); c.fill();
    c.fillStyle = '#26404f'; c.beginPath(); c.ellipse(0.02 * k, 0.2 * k, 0.17 * k, 0.065 * k, 0, 0, 7); c.fill();
  }
  function quadro(t) {
    if (!vivo) return; raf = requestAnimationFrame(quadro); if (t - t0 < 30) return; const dt = Math.min(0.1, (t - t0) / 1000); t0 = t;
    c.drawImage(sfondo, 0, 0);
    const att = st.fase === 'atterraggio' || finale;
    nub.forEach(n => { n.x -= dt * 0.12 * n.s; if (n.x < -0.25) { n.x = 1.25; n.y = 0.12 + 0.7 * Math.random(); } c.fillStyle = tr === 3 ? 'rgba(90,102,122,.28)' : 'rgba(255,250,242,.3)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse((n.x + (i - 1.5) * 0.045 * n.s) * W, (n.y - (i % 2) * 0.02) * H, 0.07 * n.s * W, 0.03 * n.s * H, 0, 0, 7); c.fill(); } });
    if (att) { const a = finale ? 1 : st.avvicina, w = 0.05 + 0.5 * a; c.fillStyle = '#2b2f33'; c.beginPath(); c.moveTo(W * (0.5 - 0.01), H * 0.78); c.lineTo(W * (0.5 + 0.01), H * 0.78); c.lineTo(W * (0.5 + w), H); c.lineTo(W * (0.5 - w), H); c.fill(); }
    scossa = Math.max(0, scossa - dt * 2); const em = st.emergenza === 'turbolenza' ? 1 : 0, j = (scossa + em * 0.8 + st.danno * 0.25) * H * 0.012;
    const ty = finale === 'schianto' ? 0.8 : att ? 0.35 + 0.4 * (finale ? 1 : st.avvicina) : 0.72 - 0.5 * st.quota; y += (ty - y) * Math.min(1, dt * 1.6);
    const x0 = W * (0.53 + (att ? st.allinea * 0.28 : 0)), y0 = y * H;
    if (st.danno > 0.2 && Math.random() < 0.6) fumo.push({ x: x0 - W * 0.02, y: y0 + H * 0.05, v: 1 });
    for (let i = fumo.length - 1; i >= 0; i--) { const f = fumo[i]; f.v -= dt * 0.7; f.x -= dt * W * 0.35; f.y -= dt * H * 0.03; if (f.v <= 0) { fumo.splice(i, 1); continue; } c.fillStyle = 'rgba(30,30,32,' + (f.v * 0.35) + ')'; c.beginPath(); c.arc(f.x, f.y, (1.3 - f.v) * W * 0.03 + 3, 0, 7); c.fill(); }
    c.save(); c.translate(x0 + (Math.random() - 0.5) * j, y0 + (Math.random() - 0.5) * j); c.rotate((finale === 'schianto' ? 0.08 : (0.5 - st.quota) * 0.12) + (st.emergenza === 'ostacolo' ? 0.2 * (st.rollio || 0) : 0)); aereo(W * 0.21);
    if (st.motore) { c.fillStyle = Math.random() < 0.5 ? '#ff9c3a' : '#ffd27a'; c.beginPath(); c.ellipse(-W * 0.05 - Math.random() * W * 0.02, W * 0.043, W * 0.04, W * 0.01, 0, 0, 7); c.fill(); }
    c.restore();
    for (let i = pezzi.length - 1; i >= 0; i--) { const p = pezzi[i]; p.x -= dt * W * 0.4; p.y += p.v * dt * H; p.v += dt * 0.9; p.r += dt * 7; if (p.y > H) { pezzi.splice(i, 1); continue; } c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = '#c9ced0'; c.fillRect(-p.s, -p.s * 0.6, p.s * 2, p.s * 1.2); c.restore(); }
    if (lampo > 0) { c.fillStyle = 'rgba(220,232,255,' + lampo * 0.7 + ')'; c.fillRect(0, 0, W, H); lampo -= dt * 3; }
  }
  ridimensiona(); raf = requestAnimationFrame(quadro); onLivello && onLivello('senza 3D');
  return {
    tratta(i) { tr = i; finale = ''; dipingi(); }, facce(f) { facce = f; }, stato(s) { Object.assign(st, s); if (s.fase !== 'fine') finale = ''; },
    evento(n) { if (n === 'pezzo') { scossa = 1; pezzi.push({ x: W * 0.5, y: y * H, v: -0.2, r: 0, s: W * 0.012 }); } if (n === 'errore') scossa = Math.max(scossa, 0.4); if (n === 'fulmine') lampo = 1; if (n === 'atterrato' || n === 'fuoripista' || n === 'schianto') finale = n === 'schianto' ? n : 'atterrato'; },
    qualita() {}, ridimensiona, attiva(v) { if (v && !vivo) { vivo = true; raf = requestAnimationFrame(quadro); } if (!v) { vivo = false; cancelAnimationFrame(raf); } },
    statistiche: () => ({ fps: 30, livello: 'senza 3D', scala: 1 }), distruggi() { vivo = false; cancelAnimationFrame(raf); },
  };
}
