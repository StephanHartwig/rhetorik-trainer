// Eigene Rede proben: Titel, Stichworte und Redezeit einer echten Rede eintragen und sie mit Aufnahme und Messung üben.
// Die Reden bleiben auf dem Gerät. Der Coach bekommt die Stichworte mit dem Paket.
import { h, fuelle, kopf, chips, geheZu } from './ui.js?v=2402';
import { fmtZeit } from './store.js?v=2402';

const K = 'rt.reden';
const MAX = 30;
export const GRENZE = { titel: 80, stichworte: 1500 };
const ZEITEN = [60, 120, 180, 300, 420, 600, 900, 1200, 1800, 2700];

export function reden() {
  try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l.filter((r) => r && typeof r.id === 'string') : []; } catch (e) { return []; }
}
const schreib = (l) => { try { localStorage.setItem(K, JSON.stringify(l)); return true; } catch (e) { return false; } };
export const redeHolen = (id) => reden().find((r) => r.id === id) || null;
// So bekommt die Bühne eine eigene Rede: wie eine feste Aufgabe mit eigener Zeit.
export function alsAufgabe(r) {
  return { aufgabe: (r.titel || '').trim() || 'Eigene Rede', soll: ZEITEN.includes(r.soll) ? r.soll : 300, aufbau: 'eigen', stichworte: (r.stichworte || '').trim(), spicker: !!r.spicker };
}

const zeitName = (v) => (v / 60) + (v === 60 ? ' Minute' : ' Minuten');

// ---------- Liste der eigenen Reden ----------
export function probenSeite(app) {
  const liste = reden();
  const neu = () => {
    if (liste.length >= MAX) return;
    const r = { id: String(Date.now()), titel: '', stichworte: '', soll: 300, spicker: true };
    schreib([r].concat(liste)); geheZu('#/proben/' + r.id);
  };
  fuelle(app,
    kopf('Eigene Rede'),
    h('p', { class: 'grau' }, 'Hier probst du eine echte Rede: einen Vortrag, eine Ansprache, eine Vorstellung. Trag Titel, Stichworte und Redezeit ein und übe sie mit Aufnahme und Messung, so oft du willst.'),
    h('div', { class: 'stapel' }, liste.map((r) => h('button', { class: 'reihe eintrag', onclick: () => geheZu('#/proben/' + r.id) },
      h('span', { class: 'eInhalt' }, h('span', { class: 'e1', lang: 'de' }, r.titel || 'Ohne Titel'), h('span', { class: 'e2' }, fmtZeit(r.soll) + (r.stichworte ? ' · mit Stichworten' : ''))),
      h('span', { class: 'pfeil' }, '›')))),
    liste.length ? null : h('p', { class: 'grau' }, 'Noch keine eigene Rede.'),
    liste.length >= MAX ? h('p', { class: 'hinweis' }, 'Mehr als ' + MAX + ' Reden passen nicht. Bitte erst eine löschen.')
      : h('button', { class: 'breit blau', onclick: neu }, 'Neue Rede'),
    h('div', { class: 'hinweis' }, 'Die Reden bleiben auf diesem Gerät. Dein Coach bekommt Titel und Stichworte mit dem Paket und prüft, ob du sie umgesetzt hast.'));
  return () => {};
}

// ---------- Eine Rede bearbeiten und starten ----------
export function redeSeite(app, id) {
  const r = redeHolen(id);
  if (!r) { fuelle(app, kopf('Eigene Rede', { ziel: '#/proben' }), h('p', {}, 'Diese Rede gibt es nicht mehr.')); return () => {}; }
  const info = h('div', { class: 'hinweis' });
  const sichern = () => { if (!schreib(reden().map((x) => (x.id === r.id ? r : x)))) info.textContent = 'Das Speichern hat nicht geklappt. Der Speicher des Geräts ist voll.'; };
  const titel = h('input', { class: 'text', type: 'text', maxlength: GRENZE.titel, placeholder: 'zum Beispiel: Vortrag beim Unternehmerfrühstück', 'aria-label': 'Titel', enterkeyhint: 'done' });
  titel.value = r.titel || '';
  titel.addEventListener('input', () => { r.titel = titel.value.slice(0, GRENZE.titel); sichern(); stand(); });
  const stich = h('textarea', { class: 'einfuegen', rows: 8, maxlength: GRENZE.stichworte, placeholder: 'Ein Stichwort je Zeile, zum Beispiel:\nEinstieg mit der Frage …\nErstes Argument\nBeispiel\nSchlusssatz', 'aria-label': 'Stichworte' });
  stich.value = r.stichworte || '';
  stich.addEventListener('input', () => { r.stichworte = stich.value.slice(0, GRENZE.stichworte); sichern(); });
  const zeit = h('select', { class: 'auswahl', 'aria-label': 'Redezeit', onchange: () => { r.soll = Number(zeit.value); sichern(); zeitHinweis(); } },
    ZEITEN.map((v) => h('option', { value: String(v) }, zeitName(v))));
  zeit.value = String(ZEITEN.includes(r.soll) ? r.soll : 300);
  const zh = h('div', { class: 'hinweis' });
  const zeitHinweis = () => { zh.textContent = Number(zeit.value) > 1200 ? 'Über 20 Minuten wird nur der Ton aufgenommen, kein Video.' : ''; };
  const spick = chips([[true, 'Zeigen'], [false, 'Verbergen']], !!r.spicker, (v) => { r.spicker = v; sichern(); });
  const start = h('button', { class: 'gross', onclick: () => geheZu('#/probe/' + r.id) }, 'Rede proben');
  const stand = () => { start.disabled = !titel.value.trim(); };
  const wahl = (name, ...inhalt) => h('div', { class: 'wahlReihe' }, h('span', { class: 'name' }, name), inhalt);
  const loeschen = () => {
    if (!confirm('Diese Rede löschen? Die Übungen dazu bleiben im Verlauf.')) return;
    schreib(reden().filter((x) => x.id !== r.id)); geheZu('#/proben');
  };
  stand(); zeitHinweis();
  fuelle(app,
    kopf('Eigene Rede', { ziel: '#/proben' }),
    h('div', { class: 'hinweis' }, 'Titel'), titel,
    h('div', { class: 'hinweis' }, 'Stichworte oder Gliederung (wenn du magst)'), stich,
    h('div', { class: 'stapel' },
      wahl('Redezeit', zeit, zh),
      wahl('Stichworte beim Reden', spick.el, h('div', { class: 'hinweis' }, 'Zeigen: Die Stichworte stehen als Spickzettel auf der Bühne. Verbergen: Du redest frei, der Coach bekommt sie trotzdem.'))),
    info,
    h('div', { class: 'fest' }, start),
    h('button', { class: 'breit leise', onclick: loeschen }, 'Rede löschen'));
  return () => {};
}
