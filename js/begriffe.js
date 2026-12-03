// Begriffe ziehen: zufällig, ohne Wiederholung, bis ein Vorrat durch ist.
// Die eingebaute Liste wird nirgends angezeigt. Nur eigene Begriffe sind einsehbar.
import { BEGRIFFE } from './begriffe-daten.js?v=2401';

const K_VERBRAUCHT = 'rt.begriffe.verbraucht';
const K_EIGENE = 'rt.begriffe.eigene';
export const KATEGORIEN = { fach: 'Fach', alltag: 'Alltag', abstrakt: 'Abstrakt', skurril: 'Skurril', unmoeglich: 'Unmöglich', eigen: 'Eigen', these: 'These', geschichte: 'Geschichte' };
// Die neun Arten, eine Rede zu beginnen. Bei der Überzeugungsrede gibt die App eine davon vor.
export const EINSTIEGE = ['sachlicher Einstieg', 'humorvoller Einstieg', 'Kompliment an die Zuhörer', 'Zitat', 'kurze Geschichte', 'rhetorische Frage', 'persönliches Erlebnis', 'aktuelles Ereignis', 'Provokation'];

let vorrat;
function liste() {
  if (!vorrat) {
    const roh = Uint8Array.from(atob(BEGRIFFE), (c) => c.charCodeAt(0));
    const key = new TextEncoder().encode('rt-vorrat-2026');
    for (let i = 0; i < roh.length; i++) roh[i] ^= key[i % key.length] ^ (i * 7 & 255);
    vorrat = JSON.parse(new TextDecoder().decode(roh));
  }
  return vorrat;
}
const lies = (k, leer) => { try { return JSON.parse(localStorage.getItem(k)) || leer; } catch (e) { return leer; } };
const schreib = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

export const eigeneBegriffe = () => lies(K_EIGENE, []);
export function eigenenHinzufuegen(text) {
  text = String(text || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  if (!text) return false;
  const l = eigeneBegriffe();
  if (l.some((x) => x.toLowerCase() === text.toLowerCase())) return false;
  l.push(text); schreib(K_EIGENE, l); return true;
}
export function eigenenLoeschen(text) { schreib(K_EIGENE, eigeneBegriffe().filter((x) => x !== text)); }

// Kurzkennung eines Eintrags. Gemerkt wird nur sie, nicht der Text: So bleibt der Speicher auch bei langen Listen klein.
export function kennung(t) {
  let k = 2166136261;
  for (let i = 0; i < t.length; i++) { k ^= t.charCodeAt(i); k = Math.imul(k, 16777619); }
  return (k >>> 0).toString(36);
}
// Zieht aus einem Vorrat ohne Wiederholung, bis er durch ist. weg: die bisher verbrauchten Kennungen
// (ältere Fassungen haben hier ganze Texte abgelegt; sie werden umgerechnet). Liefert { text, weg }.
export function zieheNeu(alle, weg) {
  if (!Array.isArray(alle) || !alle.length) return { text: '', weg: [] };
  const da = new Set(alle.map(kennung));
  let alt = new Set();
  for (const x of Array.isArray(weg) ? weg : []) { const k = da.has(x) ? x : kennung(String(x)); if (da.has(k)) alt.add(k); }
  if (alt.size >= da.size) alt = new Set();          // Vorrat durch: von vorn
  const frei = alle.filter((t) => !alt.has(kennung(t)));
  const text = frei[Math.floor(Math.random() * frei.length)];
  alt.add(kennung(text));
  return { text, weg: [...alt] };
}
function nimm(kat, alle) {
  const verbraucht = lies(K_VERBRAUCHT, {});
  const z = zieheNeu(alle, verbraucht[kat]);
  verbraucht[kat] = z.weg; schreib(K_VERBRAUCHT, verbraucht);
  return { text: z.text, kategorie: KATEGORIEN[kat] };
}

// These für die Überzeugungsrede (mit vorgegebener Art des Einstiegs) oder Erzählanlass für die Geschichte.
export function zieheAus(kat) {
  const b = nimm(kat, liste()[kat] || []);
  if (kat === 'these') b.einstieg = EINSTIEGE[Math.floor(Math.random() * EINSTIEGE.length)];
  return b;
}

export function ziehe(fachAnteil) {
  const v = liste(), eigene = eigeneBegriffe();
  // Kategorie wählen: Fachanteil laut Einstellung, der Rest gleichmäßig verteilt.
  // Eigene Begriffe zählen wie eine weitere Rest-Kategorie, gewichtet nach ihrer Anzahl.
  let kat;
  if (Math.random() * 100 < fachAnteil) kat = 'fach';
  else {
    const rest = [['alltag', 1], ['abstrakt', 1], ['skurril', 1], ['unmoeglich', 1]];
    if (eigene.length) rest.push(['eigen', Math.min(1, eigene.length / 100)]);
    let z = Math.random() * rest.reduce((s, r) => s + r[1], 0);
    kat = rest[rest.length - 1][0];
    for (const [name, gewicht] of rest) { if (z < gewicht) { kat = name; break; } z -= gewicht; }
  }
  return nimm(kat, kat === 'eigen' ? eigene : v[kat]);
}
