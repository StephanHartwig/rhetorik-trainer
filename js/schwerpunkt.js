// Schwerpunkt der Woche: Aus den letzten gemessenen Übungen schlägt die App die Stelle vor, an der am meisten zu holen ist.
// Der Schwerpunkt gilt von Montag bis Sonntag und lässt sich auf dem Startbildschirm von Hand ändern.
const K = 'rt.schwerpunkt';
const komma = (x) => String(Math.round(x * 10) / 10).replace('.', ',');

// not(schnitt): wie dringend das Thema ist; ab 1 liegt der Schnitt außerhalb des Zielbereichs.
// besser(wert, schnitt): größer als 0, wenn die Übung besser war als der bisherige Schnitt.
export const THEMEN = {
  fuell: { name: 'Füllwörter', mass: 'Füllwörter je Minute', text: komma,
    wert: (u) => (u.messung ? u.messung.sprache.fuellJeMinute : null),
    not: (m) => m / 2, besser: (x, s) => s - x,
    tipp: 'Mach an jeder Stelle, an der ein Füllwort käme, eine stille Pause.' },
  zeit: { name: 'Zeit einhalten', mass: 'Abweichung von der Zeit', text: (v) => Math.round(v) + ' %',
    wert: (u) => (u.soll ? Math.abs(Math.round((u.ist - u.soll) / u.soll * 100)) : null),
    not: (m) => m / 10, besser: (x, s) => s - x,
    tipp: 'Leg dir vorher den Schlusssatz zurecht und steuere ihn an, sobald die Zeit knapp wird.' },
  blick: { name: 'Blick zur Kamera', mass: 'Blick zur Kamera', text: (v) => Math.round(v) + ' %',
    wert: (u) => (u.koerper && !u.koerper.fehler && u.koerper.blick != null ? u.koerper.blick : null),
    not: (m) => (100 - m) / 30, besser: (x, s) => x - s,
    tipp: 'Sprich jeden Gedanken zu Ende in die Linse. Erst danach darf der Blick kurz weg.' },
  tempo: { name: 'Tempo', mass: 'Tempo', text: (v) => Math.round(v) + ' Wörter/Min.',
    wert: (u) => (u.messung ? u.messung.sprache.tempo : null),
    not: (m) => (m > 160 ? 1 + (m - 160) / 20 : m < 110 ? 1 + (110 - m) / 20 : 0.5), besser: (x, s) => Math.abs(s - 135) - Math.abs(x - 135),
    tipp: 'Ziel sind etwa 110 bis 160 Wörter je Minute. Setz nach jedem Satz einen hörbaren Punkt.' },
  melodie: { name: 'Lebendige Stimme', mass: 'Schwankung der Tonhöhe', text: (v) => komma(v) + ' Halbtöne',
    wert: (u) => { const s = u.messung && u.messung.stimme; return s && !s.keineStimme && s.tonSchwankung != null ? s.tonSchwankung : null; },
    not: (m) => (m > 0 ? 2.5 / m : 0), besser: (x, s) => x - s,
    tipp: 'Betone in jedem Satz ein Wort deutlich und geh am Satzende mit der Stimme nach unten.' },
};

// Montag der laufenden Woche als Schlüssel. Wie beim Tagesprogramm beginnt der Tag um 4 Uhr früh.
export function montag(d = new Date()) {
  const x = new Date(d.getTime() - 4 * 3600 * 1000);
  x.setDate(x.getDate() - (x.getDay() + 6) % 7);
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}
// Schnitt der letzten zehn Übungen mit diesem Wert; unter drei Werten gibt es keinen Schnitt.
export function schnitt(thema, uebungen) {
  const werte = uebungen.filter((u) => u.status === 'fertig').slice().sort((a, b) => (a.id < b.id ? 1 : -1))
    .map(THEMEN[thema].wert).filter((v) => v != null && isFinite(v)).slice(0, 10);
  return werte.length >= 3 ? Math.round(werte.reduce((a, v) => a + v, 0) / werte.length * 10) / 10 : null;
}
export function lies() {
  try { const s = JSON.parse(localStorage.getItem(K) || 'null'); return s && THEMEN[s.thema] ? s : null; } catch (e) { return null; }
}
const merke = (s) => { try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) {} return s; };
// Thema dieser Woche als Kurzname, sonst ''. Wird bei jeder neuen Übung mitgespeichert.
export function schwerpunktJetzt() { const s = lies(); return s && s.woche === montag() ? s.thema : ''; }
// Gilt für diese Woche schon ein Schwerpunkt, bleibt er. Sonst wird das dringendste Thema gewählt.
export function bestimme(uebungen) {
  const s = lies(), woche = montag();
  if (s && s.woche === woche) return s;
  let best = null;
  for (const k of Object.keys(THEMEN)) {
    const m = schnitt(k, uebungen);
    if (m == null) continue;
    const n = THEMEN[k].not(m);
    if (!best || n > best.n) best = { k, n, m };
  }
  return best ? merke({ woche, thema: best.k, schnitt: best.m, hand: false }) : null;
}
export function waehle(thema, uebungen) {
  if (!THEMEN[thema]) return lies();
  return merke({ woche: montag(), thema, schnitt: schnitt(thema, uebungen), hand: true });
}
