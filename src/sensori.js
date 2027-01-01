/* Movimento e inclinazione. Tutto facoltativo: se i dati non arrivano, il gioco usa il dito. */
export const sens = { moto: 0, scosse: 0, gamma: 0, beta: 0, giu: false, visto: 0, negato: false };
let acceso = false, prima = null;
function suMoto(e) {
  const a = e.accelerationIncludingGravity || e.acceleration; if (!a || a.x === null || a.x === undefined) return;
  const q = [a.x, a.y, a.z]; sens.visto = Date.now();
  if (prima) { const d = Math.hypot(q[0] - prima[0], q[1] - prima[1], q[2] - prima[2]); sens.moto = Math.max(sens.moto * 0.8, d); if (d > 6) sens.scosse += Math.min(d, 25); }
  prima = q;
}
function suGiro(e) {
  if (e.gamma === null || e.beta === null || e.gamma === undefined) return;
  sens.visto = Date.now();
  const ang = (screen.orientation && screen.orientation.angle) || +window.orientation || 0, r = Math.PI / 180;
  sens.giu = Math.cos(e.beta * r) * Math.cos(e.gamma * r) < -0.6;
  /* quanto è girato come un volante, ricavato da dove punta la gravità: vale col telefono piatto, inclinato o dritto davanti al viso */
  const gx = Math.cos(e.beta * r) * Math.sin(e.gamma * r), gy = Math.sin(e.beta * r), gz = Math.cos(e.beta * r) * Math.cos(e.gamma * r);
  sens.gamma = (ang === 90 ? Math.atan2(gy, Math.hypot(gx, gz)) : ang === 270 || ang === -90 ? Math.atan2(-gy, Math.hypot(gx, gz)) : Math.atan2(gx, Math.hypot(gy, gz))) / r;
  sens.beta = e.beta;
}
function ascolta() { if (acceso) return; acceso = true; addEventListener('devicemotion', suMoto); addEventListener('deviceorientation', suGiro); }
/* Va chiamata dentro il tocco su "Entra": su iPhone è l'unico momento in cui il permesso si può chiedere */
export function chiediSensori() {
  const chiedi = C => { try { return C && typeof C.requestPermission === 'function' ? C.requestPermission() : Promise.resolve('granted'); } catch (e) { return Promise.resolve('denied'); } };
  const a = chiedi(window.DeviceMotionEvent), b = chiedi(window.DeviceOrientationEvent);
  return Promise.all([a, b].map(p => p.catch(() => 'denied'))).then(r => { if (r.indexOf('granted') >= 0) ascolta(); sens.negato = r.indexOf('granted') < 0; return !sens.negato; });
}
export const sensoriVivi = () => Date.now() - sens.visto < 1500;
