// Auswertungspaket für den Coach bauen, Ergebniscode (RT1|…) lesen, Serie der Übungstage zählen.
import { THEMEN } from './schwerpunkt.js?v=2402';
import { fmtZeit, tagSchluessel } from './store.js?v=2402';

const MODUS = { rede: 'Stegreifrede', schlag: 'Schlagfertigkeit', einwand: 'Einwand', pitch: 'Pitch' };
const AUFBAU = { klassisch: 'klassisch', frei: 'frei', these: 'Überzeugungsrede', geschichte: 'Geschichte', eigen: 'eigene, vorbereitete Rede' };
// Name der Übungsart für Listen und Überschriften
export const artName = (u) => (u.modus === 'rede' && u.aufbau === 'these' ? 'Überzeugungsrede' : u.modus === 'rede' && u.aufbau === 'geschichte' ? 'Geschichte' : u.modus === 'rede' && u.aufbau === 'eigen' ? 'Eigene Rede' : MODUS[u.modus] || u.modus);
export const aufbauName = (u) => AUFBAU[u.aufbau] || u.aufbau || '';
const komma = (x) => String(x).replace('.', ',');
const vz = (x) => (x > 0 ? '+' : x < 0 ? '−' : '±') + Math.abs(x);

// ---------- Auswertungspaket (Format: COACH_Projektanweisung, Abschnitt 2) ----------
// opt.ohneWunsch: ohne den Auftrag an den Coach am Ende (für den Export)
export function paketText(u, opt = {}) {
  const z = [];
  const d = Math.round(u.ist - u.soll), p = Math.round((u.ist - u.soll) / u.soll * 100);
  z.push('RHETORIK-TRAINER · AUSWERTUNGSPAKET');
  z.push('Modus: ' + (MODUS[u.modus] || u.modus) + (u.art ? ' (' + u.art + ')' : ''));
  if (u.modus === 'pitch') {
    z.push('Angebot (Angabe der Person): ' + (u.angebot || 'nicht angegeben'));
    if (u.thema) z.push('Thema dieses Pitchs: ' + u.thema);
    if (u.wunsch) z.push('Gesucht (Angabe der Person): ' + u.wunsch);
    z.push(u.kniff ? 'Kniff (von der App vorgegeben): ' + u.kniff : 'Kniff: keine Vorgabe');
    if (u.tonart) z.push('Tonart (von der App vorgegeben): ' + u.tonart);
  } else z.push('Aufgabe: ' + u.aufgabe);
  if (u.modus === 'rede') z.push('Aufbau: ' + aufbauName(u));
  if (u.einstieg) z.push('Einstieg (von der App vorgegeben): ' + u.einstieg);
  if (u.stichworte) z.push('', 'GEPLANTE STICHWORTE (von der Person eingetragen' + (u.spicker ? ', beim Reden sichtbar' : ', beim Reden verborgen') + ')', u.stichworte, '');
  z.push('Bildausschnitt: ' + (u.typ === 'ton' ? 'nur Ton' : u.ausschnitt === 'ganz' ? 'Ganzkörper' : 'nah'));
  z.push('Zeit: Soll ' + fmtZeit(u.soll) + ' · Ist ' + fmtZeit(u.ist) + ' · Abweichung ' + vz(d) + ' s (' + vz(p) + ' %)');

  const m = u.messung;
  if (u.transkript && u.transkript.length) {
    z.push('', 'TRANSKRIPT (automatisch erstellt, Hörfehler möglich)');
    for (const t of u.transkript) z.push('[' + fmtZeit(t.t) + '] ' + t.text);
  }
  if (m) {
    const s = m.stimme, sp = m.sprache;
    z.push('', 'STIMME (Schätzungen des Geräts)');
    z.push('Tempo: ' + sp.tempo + ' Wörter je Minute (' + sp.woerter + ' Wörter)');
    const satz = [];
    if (sp.satzlaenge != null && !sp.satzUnsicher) satz.push('Satzlänge im Schnitt ' + komma(sp.satzlaenge) + ' Wörter');
    if (sp.woerterJeAbschnitt != null && !s.unsicher) satz.push(komma(sp.woerterJeAbschnitt) + ' Wörter je Sprechabschnitt (zwischen zwei Atempausen)');
    if (satz.length) z.push(satz.join(' · '));
    const fuell = Object.entries(sp.fuellEinzeln).sort((a, b) => b[1] - a[1]).map(([w, n]) => w + ' ' + n).join(', ');
    z.push('Füllwörter: ' + sp.fuellGesamt + ' (' + komma(sp.fuellJeMinute) + ' je Minute)' + (fuell ? ': ' + fuell : '') + '. „äh“ und „ähm“ fehlen im Transkript oft, der Wert ist eher zu niedrig.');
    if (s.keineStimme) z.push('Pausen und Stimme: keine Stimme erkannt.');
    else if (s.unsicher) z.push('Pausen und Lautstärke: unsicher, die Stimme hob sich kaum vom Raumgeräusch ab.');
    else {
      z.push('Pausen ab 0,7 s: ' + s.pausen + ' (davon ab 2 s: ' + s.pausenLang + ') · im Schnitt ' + komma(s.pausenMittel) + ' s · längste ' + komma(s.laengstePause) + ' s' + (s.laengstePause ? ' bei ' + fmtZeit(s.laengstePauseBei) : ''));
      if (s.pausenListe && s.pausenListe.length) z.push('Pausen im Einzelnen: ' + s.pausenListe.slice(0, 40).map((x) => fmtZeit(x.von) + ' (' + komma(x.laenge) + ' s)').join(', '));
      z.push('Sprechanteil ' + s.sprechAnteil + ' % · erste Worte nach ' + komma(s.ersteWorteNach) + ' s');
      if (s.lautSchwankung != null) z.push('Schwankung der Lautstärke: ' + komma(s.lautSchwankung) + ' dB');
    }
    if (!s.keineStimme && s.tonhoehe != null) z.push('Tonhöhe: Mitte ' + s.tonhoehe + ' Hz · Schwankung ' + komma(s.tonSchwankung) + ' Halbtöne');
  }
  const k = u.koerper;
  if (k && !k.fehler) {
    z.push('', 'KÖRPER (Schätzungen des Geräts, etwa alle ' + komma(k.schritt) + ' s ein Bild)');
    if (k.modus === 'ganz') {
      if (!k.standUnsicher) {
        if (k.schwankenSchulter != null) z.push('Stand: Schwanken Schultern ' + k.schwankenSchulter + ' %, Hüfte ' + k.schwankenHuefte + ' % der Schulterbreite · Standortwechsel ' + k.standortwechsel);
        else z.push('Stand: Standortwechsel ' + k.standortwechsel);
        z.push('Hände: beide sichtbar in ' + k.haendeSichtbar + ' % der Zeit' + (k.handBewegung != null ? ' · Handbewegung ' + k.handBewegung + ' (100 = eine Schulterbreite je Sekunde)' : ''));
      }
      if (k.blick != null) z.push('Kopf zur Kamera: ' + k.blick + ' % der Zeit (aus der Kopfhaltung geschätzt)');
    } else {
      if (k.blick != null) z.push('Blick zur Kamera: ' + k.blick + ' % der Zeit');
      if (!k.mimikUnsicher) z.push('Mimik: ' + k.mimikWechsel + ' Wechsel im Gesichtsausdruck (' + komma(k.mimikWechselJeMinute) + ' je Minute) · Lächeln ' + k.laecheln + ' % der Zeit');
    }
    for (const h of k.hinweise || []) z.push('Hinweis: ' + h);
  }
  if (u.bilder && u.bilder.length) {
    z.push('', 'BILDER: ' + u.bilder.length + ' Einzelbilder in dieser Reihenfolge');
    u.bilder.forEach((b, i) => z.push((i + 1) + ' · ' + fmtZeit(b.t) + ' · ' + b.grund));
  }
  // Auflösung: Bei den kurzen Übungen will Stephan sehen, wie er es hätte sagen können – in drei Varianten.
  const vg = u.vergleich ? vergleichZeilen(u.vergleich, kurzwerte(u)) : [];
  if (vg.length) {
    z.push('', 'VORIGER VERSUCH (dieselbe Aufgabe; dies ist Versuch ' + (u.versuch || 2) + ')');
    for (const r of vg) z.push(r.name + ': vorher ' + r.vorher + ' · jetzt ' + r.jetzt);
    if (!opt.ohneWunsch) z.push('Sag in ein bis zwei Sätzen, was sich gegenüber dem vorigen Versuch verändert hat.');
  }
  if (opt.ohneWunsch) return z.join('\n');
  if (u.schwerpunkt && THEMEN[u.schwerpunkt]) z.push('', 'SCHWERPUNKT DER WOCHE: ' + THEMEN[u.schwerpunkt].name, 'Daran arbeitet die Person diese Woche gezielt. Geh in der Bewertung ausdrücklich darauf ein.');
  if (u.aufbau === 'eigen') z.push('', 'MASSSTAB EIGENE REDE', 'Die Person probt eine eigene, vorbereitete Rede; das Thema hat sie selbst gewählt. Bewerte wie gewohnt und prüfe zusätzlich: Sind die geplanten Stichworte erkennbar und in sinnvoller Reihenfolge umgesetzt? Was fehlte, was kam ungeplant dazu? Passt die Rede in die geplante Zeit? Sind keine Stichworte angegeben, bewerte Aufbau und roten Faden aus dem Transkript.');
  if (u.aufbau === 'these') z.push('', 'MASSSTAB ÜBERZEUGUNGSREDE', 'Die Aufgabe ist eine These, die verteidigt wird. Prüfe das ganze Gerüst: den vorgegebenen Einstieg, drei verschieden gestützte Argumente, ein Was-wäre-wenn-Bild für den Fall, dass niemand handelt, die Wiederholung der drei Punkte, eine klare Handlungsaufforderung und danach einen gesetzten Schlusspunkt. Nenne die Stelle, an der der vorgegebene Einstieg umgesetzt ist, oder sag, dass er fehlt.');
  if (u.aufbau === 'geschichte') z.push('', 'MASSSTAB GESCHICHTE', 'Die Aufgabe ist eine persönliche Geschichte in der vorgegebenen Zeit. Maßstab: ein einziges Erlebnis, Einstieg mitten in der Szene mit Ort und Zeit, Gegenwartsform, ein Wendepunkt, ein Schlusssatz mit der Lehre daraus. Das Gerüst mit drei Argumenten gilt hier nicht.');
  if (u.modus === 'pitch') z.push('', 'MASSSTAB PITCH', 'Das ist ein Pitch: die Kurzvorstellung des eigenen Angebots vor einem Netzwerk, in dem viele nacheinander sprechen. Bewerte nach dem Abschnitt „Modus Pitch“ deiner Anweisung: zuerst die Zeit, dann ob der Pitch auffällt und hängen bleibt, ob klar wird, was die Person für wen tut, ob eine konkrete Handlungsaufforderung kommt und ob der Schluss sitzt.' + (u.kniff ? ' Prüfe, ob der vorgegebene Kniff und die Tonart umgesetzt sind, und nenne die Stelle.' : '') + ' Schreib am Ende unter „So hätte dein Pitch klingen können“ einen Pitch wörtlich aus, der in die Soll-Zeit passt. Nutze dafür nur, was im Paket über das Angebot steht, und erfinde nichts dazu.');
  if (u.modus === 'schlag') z.push('', 'AUFLÖSUNG GEWÜNSCHT', 'Gib nach der Bewertung statt einer Musterantwort eine Auflösung unter der Überschrift „So hättest du es sagen können“: drei verschiedene Musterantworten auf genau diese Aussage, jede mit einer anderen Technik. Nenne zu jeder Variante die Technik und schreib die Antwort wörtlich aus, höchstens drei Sätze.');
  if (u.modus === 'einwand') z.push('', 'AUFLÖSUNG GEWÜNSCHT', 'Gib nach der Bewertung statt eines einzelnen alternativen Bildes eine Auflösung unter der Überschrift „So hättest du es sagen können“: drei verschiedene Musterantworten auf genau diesen Einwand, jede mit einem bildhaften Vergleich aus einer anderen Welt und mit der Brücke „Und genauso ist es mit …“. Schreib jede Antwort wörtlich aus, höchstens drei Sätze.');
  return z.join('\n');
}

// ---------- Zweiter Versuch: die wichtigsten Werte zweier Übungen nebeneinander ----------
export function kurzwerte(u) {
  const m = u.messung, s = m && m.stimme, k = u.koerper;
  return { versuch: u.versuch || 1, soll: u.soll, ist: u.ist, note: u.ergebnis ? u.ergebnis.note : '',
    fuell: m ? m.sprache.fuellJeMinute : null, tempo: m ? m.sprache.tempo : null,
    pausen: s && !s.keineStimme && !s.unsicher ? s.pausen : null,
    melodie: s && !s.keineStimme && s.tonSchwankung != null ? s.tonSchwankung : null,
    blick: k && !k.fehler && k.blick != null ? k.blick : null };
}
// a: Kurzwerte vorher, b: Kurzwerte jetzt. urteil ist nur gesetzt, wo „besser“ eindeutig ist.
export function vergleichZeilen(a, b) {
  const z = [];
  const dazu = (name, x, y, text, gut) => {
    if (x == null || y == null || !isFinite(x) || !isFinite(y)) return;
    const g = gut ? gut(x, y) : 0;
    z.push({ name, vorher: text(x), jetzt: text(y), pfeil: y > x ? '↑' : y < x ? '↓' : '=', urteil: g > 0 ? 'besser' : g < 0 ? 'schlechter' : '' });
  };
  const ab = (k) => (k.soll ? Math.round((k.ist - k.soll) / k.soll * 100) : null);
  dazu('Zeitabweichung', ab(a), ab(b), (v) => vz(v) + ' %', (x, y) => Math.abs(x) - Math.abs(y));
  dazu('Füllwörter je Minute', a.fuell, b.fuell, komma, (x, y) => x - y);
  dazu('Tempo', a.tempo, b.tempo, (v) => v + ' Wörter/Min.');
  dazu('Pausen', a.pausen, b.pausen, String);
  dazu('Stimmmelodie', a.melodie, b.melodie, (v) => komma(v) + ' Halbtöne');
  dazu('Blick zur Kamera', a.blick, b.blick, (v) => v + ' %', (x, y) => y - x);
  const na = noteZahl(a.note), nb = noteZahl(b.note);
  if (na != null && nb != null) z.push({ name: 'Note', vorher: a.note, jetzt: b.note, pfeil: nb < na ? '↑' : nb > na ? '↓' : '=', urteil: nb < na ? 'besser' : nb > na ? 'schlechter' : '' });
  return z;
}

// ---------- Ergebniscode ----------
// Beispiel: RT1|Note=2-|Einstieg=1|Argumente=0.5|Aufforderung=0|Schluss=1|Bild=0.5|Aufgabe=Vor jedem Argument zwei Sekunden Pause
export function codeLesen(text) {
  const treffer = String(text || '').match(/RT1\|[^\n\r]*/g);
  if (!treffer) return null;
  const zeile = treffer[treffer.length - 1].replace(/[`*]+$/, '').trim();
  const teile = zeile.split('|').slice(1);
  const erg = { punkte: {}, code: zeile };
  for (const t of teile) {
    const i = t.indexOf('=');
    if (i < 0) continue;
    const name = t.slice(0, i).trim(), wert = t.slice(i + 1).trim();
    if (name === 'Note') erg.note = wert.replace(/\s+/g, '').replace('–', '-').replace('−', '-');
    else if (name === 'Aufgabe') erg.aufgabe = wert;
    else if (/^(0([.,]0+)?|0[.,]50*|1([.,]0+)?)$/.test(wert)) erg.punkte[name] = Number(wert.replace(',', '.'));
  }
  if (!erg.note || noteZahl(erg.note) == null) return null;
  return erg;
}
// "2-" → 2.3, "2+" → 1.7, "2-3" → 2.5, "3" → 3
export function noteZahl(note) {
  const m = String(note || '').match(/^([1-6])(?:([+-])|-([1-6]))?$/);
  if (!m) return null;
  const n = Number(m[1]);
  if (m[3]) return (n + Number(m[3])) / 2;
  return m[2] === '+' ? n - 0.3 : m[2] === '-' ? n + 0.3 : n;
}

// ---------- Tage in Folge und Aufgabe für morgen ----------
export function serie(uebungen, heute = new Date()) {
  const tage = new Set(uebungen.filter((u) => u.status === 'fertig').map((u) => u.tag || tagSchluessel(new Date(u.datum))));
  // Über Kalendertage zählen (mittags, damit die Zeitumstellung keinen Tag verschluckt oder verdoppelt)
  const schluessel = (x) => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  const [j, m, t] = tagSchluessel(heute).split('-').map(Number);
  const d = new Date(j, m - 1, t, 12);
  const heuteDa = tage.has(schluessel(d));
  let n = 0;
  if (!heuteDa) d.setDate(d.getDate() - 1);          // heute noch offen: die Serie läuft bis gestern
  while (tage.has(schluessel(d))) { n++; d.setDate(d.getDate() - 1); }
  return { tage: n, heute: heuteDa };
}
export function aufgabeFuerMorgen(uebungen) {
  const mit = uebungen.filter((u) => u.ergebnis && u.ergebnis.aufgabe).sort((a, b) => (a.ergebnis.datum < b.ergebnis.datum ? 1 : -1));
  return mit.length ? mit[0].ergebnis.aufgabe : '';
}
