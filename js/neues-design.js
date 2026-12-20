/* Rhetorik-Trainer: Bausteine der Schaltzentrale. Wird vor js/app.js geladen; app.js baut damit die Startseite. Nur Darstellung. */
/* Bausteine der Schaltzentrale (20.12.2026), gleich in den Werkzeugen von fiwi-consult: Himmel, Leiste oben, Begrüßung,
   Kern mit Kacheln und Lichtlinien, Kacheln verschieben. Nur Darstellung – diese Bausteine lesen und ändern keine Daten.
   Gemerkt werden im Browser nur hell/dunkel, Animation aus/an und die Reihenfolge der Kacheln. */
window.ndSchaltzentrale = function (P) {
  "use strict";
  var wurzel = document.documentElement, NS = "http://www.w3.org/2000/svg";
  function merke(n, w) { try { localStorage.setItem(P + n, w); } catch (e) {} }
  function gemerkt(n) { try { return localStorage.getItem(P + n); } catch (e) { return null; } }
  function vergiss(n) { try { localStorage.removeItem(P + n); } catch (e) {} }
  if (gemerkt("thema") === "hell") wurzel.classList.add("hell");
  var BILD = {
    stapel: '<path d="M12 3 3 7.5l9 4.5 9-4.5L12 3z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    haus: '<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
    saeulen: '<path d="M5 20v-6M12 20V5M19 20v-10"/>',
    liste: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/>',
    lupe: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    tabelle: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 10h17M3.5 14.5h17M9.5 10v9M15 10v9"/>',
    frage: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M10 10.5a2 2 0 1 1 2.8 1.8c-.6.3-.8.7-.8 1.4M12 17h.01"/>',
    euro: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="M15.5 12.5a3.3 3.3 0 1 0 0 5M9.5 14h4M9.5 16h4"/>',
    radar: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="m12 12 6-6M15 5.5h3.5V9"/>',
    kalender: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    blatt: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
    rad: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    uhr: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    doppelt: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
    leute: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.3c1.8.9 3 2.9 3 5.7"/>',
    pfeil: '<path d="M7 17 17 7M9 7h8v8"/>',
    kreuz: '<path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"/>',
    schild: '<path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6l-7-3z"/><path d="m9 12 2.2 2.2L15 10.5"/>',
    haken: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>',
    brief: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
    besen: '<path d="M14 4 9 13M6 20c0-4 1.5-6 4-7l4 2.2c-.2 2.6-2 4.800-4 4.800z"/><path d="M6 20h4"/>',
    funke: '<path d="M10 3c.6 4.200 2.800 6.400 7 7-4.200.6-6.400 2.800-7 7-.6-4.200-2.800-6.400-7-7 4.200-.6 6.400-2.800 7-7z"/><path d="M18.500 15v5M16 17.500h5"/>',
    ordner: '<path d="M3.500 7.500a2 2 0 0 1 2-2h4l2 2.500h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    drucker: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    stern: '<path d="m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800-4.300-4.100 5.900-.900z"/>',
    sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    mond: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    spiel: '<path d="M8 5l11 7-11 7z"/>',
    zurueck: '<path d="M15 5l-7 7 7 7"/>'
  };
  function z(name, klasse) { return '<svg class="sz-z' + (klasse ? " " + klasse : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (BILD[name] || BILD.blatt) + '</svg>'; }
  function el(tag, klasse, html) { var n = document.createElement(tag); if (klasse) n.className = klasse; if (html !== undefined) n.innerHTML = html; return n; }
  function q(s, w) { return (w || document).querySelector(s); }
  function alle(s, w) { return Array.prototype.slice.call((w || document).querySelectorAll(s)); }
  function ruhig() { return document.body.classList.contains("nd-ruhig") || matchMedia("(prefers-reduced-motion: reduce)").matches; }

  // Himmel hinter allem; gibt die beiden Knöpfe „Hell/Dunkel“ und „Animation aus/an“ zurück
  function grund() {
    var himmel = el("div", "nd-himmel", '<div class="s"></div><i class="a"></i><i class="b"></i><i class="c"></i><div class="boden"></div>');
    himmel.setAttribute("aria-hidden", "true");
    document.body.prepend(himmel);
    var knoepfe = el("div", "nd-knoepfe nd-im-fluss",
      '<button type="button" class="nd-thema" title="Wechselt zwischen heller und dunkler Oberfläche">' + z("sonne", "sonne") + z("mond", "mond") + '<span></span></button>'
      + '<button type="button" class="nd-bewegung" title="Schaltet die Bewegung im Hintergrund aus oder wieder an">' + z("pause", "pause") + z("spiel", "spiel") + '<span></span></button>');
    var thema = q(".nd-thema", knoepfe), bewegung = q(".nd-bewegung", knoepfe);
    function texte() {
      q("span", thema).textContent = wurzel.classList.contains("hell") ? "Dunkel" : "Hell";
      q("span", bewegung).textContent = document.body.classList.contains("nd-ruhig") ? "Animation an" : "Animation aus";
    }
    if (gemerkt("ruhig") === "1") document.body.classList.add("nd-ruhig");
    texte();
    thema.addEventListener("click", function () { merke("thema", wurzel.classList.toggle("hell") ? "hell" : "dunkel"); texte(); });
    bewegung.addEventListener("click", function () { merke("ruhig", document.body.classList.toggle("nd-ruhig") ? "1" : "0"); texte(); });
    document.body.classList.add("sz");
    return knoepfe;
  }

  // Leiste oben: Marke, Bereiche, rechts freie Elemente und die beiden Knöpfe
  function leiste(o) {
    var kopf = el("header", "sz-leiste"), innen = el("div", "sz-leiste-innen");
    var marke = el("button", "sz-marke", z(o.bild || "stapel") + "<span></span>"); marke.type = "button"; marke.title = "Zur Übersicht";
    q("span", marke).append(o.marke[0]); var gold = el("i"); gold.textContent = o.marke[1]; q("span", marke).append(gold);
    marke.addEventListener("click", function () { o.aufMarke(); });
    var nav = el("nav", "sz-nav"); nav.setAttribute("aria-label", "Bereiche wählen");
    (o.eintraege || []).forEach(function (e) {
      var b = el("button", null, z(e.bild) + "<span></span>"); b.type = "button"; q("span", b).textContent = e.titel; b.dataset.schluessel = e.schluessel;
      b.addEventListener("click", function () { e.klick(); }); nav.append(b);
    });
    var rechts = el("div", "sz-rechts");
    (o.rechts || []).forEach(function (n) { if (n) rechts.append(n); });
    innen.append(marke); if ((o.eintraege || []).length) innen.append(nav); innen.append(rechts); kopf.append(innen);
    q(".nd-himmel").after(kopf);
    return { el: kopf, nav: nav, rechts: rechts, hier: function (s) { alle("button", nav).forEach(function (b) { b.classList.toggle("hier", b.dataset.schluessel === s); }); } };
  }

  function held(vorn, hinten, satz) {
    var h = el("div", "sz-held", '<div class="sz-zeile-oben" hidden></div><h1></h1><p></p>');
    q("h1", h).append(vorn); var g = el("span", "nd-gold"); g.textContent = hinten; q("h1", h).append(g); q("p", h).textContent = satz;
    return h;
  }

  // Schaltzentrale: Kern in der Mitte, Kacheln rundherum, Lichtlinien, Verschieben
  function zentrale(o) {
    var bereich = el("section", "sz-zentrale"); bereich.setAttribute("aria-label", "Bereiche");
    var feld = el("div", "sz-kacheln");
    var kern = el("div", "sz-kern", '<div class="ring r0"></div><div class="schein"></div><div class="ring r3"></div><div class="ring r1"></div><div class="ring r2"></div>'
      + '<div class="umlauf"><i></i></div><div class="umlauf zwei"><i></i></div><div class="scheibe">' + z(o.bild || "stapel")
      + '<div class="gross">–</div><div class="unter"></div><div class="klein-zeile"></div></div>');
    kern.setAttribute("aria-hidden", "true");
    var bild = document.createElementNS(NS, "svg"); bild.setAttribute("class", "sz-linien"); bild.setAttribute("aria-hidden", "true");
    feld.append(kern, bild);
    var ordnung = el("p", "sz-ordnung", '<span>Die Kacheln lassen sich verschieben: mit der Maus anfassen, auf eine andere Kachel ziehen, loslassen.</span><button type="button">Reihenfolge zurücksetzen</button>');
    bereich.append(feld, ordnung);
    var aktuell = {}, anfangsFolge = [];
    function kacheln() { return alle(".sz-kachel", feld); }

    function linien() {
      while (bild.firstChild) bild.removeChild(bild.firstChild);
      if (getComputedStyle(bild).display === "none" || !feld.offsetParent) return;
      var f = feld.getBoundingClientRect(), k = kern.getBoundingClientRect(), mx = k.left - f.left + k.width / 2, my = k.top - f.top + k.height / 2, r = k.width / 2;
      var verlauf = document.createElementNS(NS, "defs");
      verlauf.innerHTML = '<linearGradient id="sz-verlauf" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + f.width + '" y2="0"><stop offset="0" stop-color="#6FD6FF"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F2BC62"/></linearGradient>';
      bild.append(verlauf);
      var seite = Math.min(4, Math.ceil(Math.min(8, kacheln().length) / 2));   // so viele Kacheln stehen links und rechts neben dem Kern
      kacheln().slice(0, seite * 2).forEach(function (kachel, i) {
        var links = i < seite, reihe = i % seite, b = kachel.getBoundingClientRect(), y = b.top - f.top + b.height / 2, x = (links ? b.right : b.left) - f.left;
        var w = (reihe - (seite - 1) / 2) * 0.34, zx = mx + (links ? -1 : 1) * Math.cos(w) * r, zy = my + Math.sin(w) * r, mitte = (x + zx) / 2;
        ["spur", "strom"].forEach(function (klasse) {
          var p = document.createElementNS(NS, "path");
          p.setAttribute("d", "M" + x + " " + y + " C" + mitte + " " + y + "," + mitte + " " + zy + "," + zx + " " + zy); p.setAttribute("class", klasse);
          if (klasse === "strom") { p.style.animationDelay = (-reihe * 0.7 - (links ? 0 : 1.3)) + "s"; p.style.animationDirection = links ? "normal" : "reverse"; }
          else kachel._spur = p;
          bild.append(p);
        });
      });
    }
    feld.addEventListener("pointerover", function (e) { var k = e.target.closest(".sz-kachel"); if (k && k._spur) k._spur.classList.add("an"); });
    feld.addEventListener("pointerout", function (e) { var k = e.target.closest(".sz-kachel"); if (k && k._spur) k._spur.classList.remove("an"); });
    feld.addEventListener("pointermove", function (e) {   // Lichtfleck unter dem Mauszeiger
      var k = e.target.closest(".sz-kachel"); if (!k) return;
      var b = k.getBoundingClientRect(); k.style.setProperty("--mx", (e.clientX - b.left) + "px"); k.style.setProperty("--my", (e.clientY - b.top) + "px");
    });
    if (window.ResizeObserver) new ResizeObserver(linien).observe(feld);

    function ordnen(folge) {
      if (!Array.isArray(folge) || folge.length !== anfangsFolge.length || anfangsFolge.some(function (id) { return folge.indexOf(id) < 0; })) return false;
      folge.forEach(function (id) { feld.insertBefore(aktuell[id].knoten, bild); });
      linien(); return true;
    }
    q("button", ordnung).addEventListener("click", function () { ordnen(anfangsFolge); vergiss(o.merker || "kacheln"); });

    function fuellen(b, k) {
      var t = q(".titel", b), i = q(".info", b), zn = q(".sz-zahl", b);
      if (t.textContent !== k.titel) t.textContent = k.titel;
      if (i.textContent !== (k.info || "")) i.textContent = k.info || "";
      var hat = k.zahl !== undefined && k.zahl !== null && k.zahl !== "";
      if (zn.hidden !== !hat) zn.hidden = !hat;
      if (hat && zn.textContent !== String(k.zahl)) zn.textContent = String(k.zahl);
      zn.classList.toggle("rot", !!k.rot); zn.classList.toggle("gut", !!k.gut);
      b.classList.toggle("achtung", !!k.achtung);
    }
    // Kacheln setzen: gleiche Kacheln wie zuvor werden nur aufgefrischt (so bleibt eine eigene Reihenfolge stehen)
    function setze(liste) {
      var ids = liste.map(function (k) { return k.id; });
      var gleich = ids.length === anfangsFolge.length && ids.every(function (id) { return aktuell[id]; });
      if (gleich) { liste.forEach(function (k) { k.knoten = aktuell[k.id].knoten; aktuell[k.id] = k; fuellen(k.knoten, k); }); return; }
      kacheln().forEach(function (b) { b.remove(); });
      aktuell = {}; anfangsFolge = ids;
      liste.forEach(function (k) {
        var b = el("button", "sz-kachel" + (k.farbe ? " " + k.farbe : ""), '<span class="bild">' + z(k.bild) + '</span><span class="ktext"><span class="titel"></span><span class="info"></span></span><span class="sz-zahl" hidden></span>');
        b.type = "button"; b.dataset.kachel = k.id; k.knoten = b; aktuell[k.id] = k; fuellen(b, k);
        b.addEventListener("click", function () { var a = aktuell[k.id]; if (a && a.klick) a.klick(); });
        feld.insertBefore(b, bild);
      });
      feld.dataset.anzahl = String(liste.length);
      try { ordnen(JSON.parse(gemerkt(o.merker || "kacheln") || "null")); } catch (e) {}
      linien();
    }

    function tauschen(a, b) {
      var vorher = b.getBoundingClientRect(), nachA = a.nextSibling === b ? a : a.nextSibling, nachB = b.nextSibling === a ? b : b.nextSibling;
      feld.insertBefore(a, nachB); feld.insertBefore(b, nachA);
      var jetzt = b.getBoundingClientRect();
      b.style.transition = "none"; b.style.transform = "translate(" + (vorher.left - jetzt.left) + "px," + (vorher.top - jetzt.top) + "px)";
      b.getBoundingClientRect(); b.style.transition = ""; b.classList.add("platz"); b.style.transform = "";
      setTimeout(function () { b.classList.remove("platz"); }, 320);
    }
    // Verschieben: Ein Klick ohne Ziehen bleibt ein Klick; nach einem Ziehen wird der Klick verschluckt, damit dabei nie etwas ausgelöst wird.
    var zug = null, gezogenAm = 0;
    feld.addEventListener("pointerdown", function (e) { var k = e.target.closest(".sz-kachel"); if (k && !e.button && e.pointerType !== "touch") zug = { k: k, x: e.clientX, y: e.clientY, aktiv: false, ziel: null }; });
    document.addEventListener("pointermove", function (e) {
      if (!zug) return;
      var dx = e.clientX - zug.x, dy = e.clientY - zug.y;
      if (!zug.aktiv) { if (Math.abs(dx) + Math.abs(dy) < 9) return; zug.aktiv = true; zug.k.classList.add("zieht"); document.body.classList.add("sz-ordnet"); }
      zug.k.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.05) rotate(" + Math.max(-4, Math.min(4, dx / 40)) + "deg)";
      zug.k.style.pointerEvents = "none";
      var unter = document.elementFromPoint(e.clientX, e.clientY);
      zug.k.style.pointerEvents = "";
      var ziel = unter && unter.closest ? unter.closest(".sz-kachel") : null;
      if (ziel === zug.k || (ziel && !feld.contains(ziel))) ziel = null;
      if (zug.ziel && zug.ziel !== ziel) zug.ziel.classList.remove("ziel");
      if (ziel) ziel.classList.add("ziel");
      zug.ziel = ziel;
    });
    function ende() {
      var zg = zug; zug = null;
      if (!zg || !zg.aktiv) return;
      gezogenAm = Date.now();
      zg.k.classList.remove("zieht"); zg.k.style.transform = ""; document.body.classList.remove("sz-ordnet");
      if (zg.ziel) { zg.ziel.classList.remove("ziel"); tauschen(zg.k, zg.ziel); merke(o.merker || "kacheln", JSON.stringify(kacheln().map(function (k) { return k.dataset.kachel; }))); }
      linien(); setTimeout(linien, 340);
    }
    document.addEventListener("pointerup", ende);
    document.addEventListener("pointercancel", ende);
    document.addEventListener("click", function (e) { if (Date.now() - gezogenAm < 500) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

    // Kern: große Zahl (zählt beim ersten Mal hoch), Zeile darunter, kleine Zeile aus Paaren [Wert, Text]
    var gezaehlt = false;
    function kernZeigen(gross, unter, paare) {
      var ziel = q(".gross", kern), zeile = q(".klein-zeile", kern), u = q(".unter", kern);
      if (u.textContent !== unter) u.textContent = unter;
      zeile.textContent = "";
      (paare || []).filter(function (p) { return p && p[0] !== null && p[0] !== undefined; }).forEach(function (p, i) {
        if (i) zeile.append(" · "); var b = el("b"); b.textContent = p[0]; zeile.append(b, " " + p[1]);
      });
      if (gross === null || gross === undefined) { ziel.textContent = "–"; return; }
      gross = String(gross);
      var ende = Number(gross.replace(/\./g, ""));
      if (gezaehlt || !ende || isNaN(ende) || ende < 10 || ruhig()) { ziel.textContent = gross; return; }
      gezaehlt = true;
      var anfang = null;
      requestAnimationFrame(function schritt(zeit) {
        anfang = anfang || zeit; var a = Math.min(1, (zeit - anfang) / 1400);
        ziel.textContent = a < 1 ? Math.round(ende * (1 - Math.pow(1 - a, 3))).toLocaleString("de-DE") : gross;
        if (a < 1) requestAnimationFrame(schritt);
      });
    }
    return { el: bereich, feld: feld, kern: kern, setze: setze, linien: linien, kernZeigen: kernZeigen, kacheln: kacheln };
  }

  // Wegweiser einer Unterseite: Rückweg, Name des Bereichs, auf Wunsch Reiter [{titel, hier, klick, zahl, rot}]
  function wegweiser(ort, o) {
    ort.textContent = "";
    if (!o) return;
    var zurueck = el("button", "sz-zurueck", z("zurueck") + "<span>Übersicht</span>"); zurueck.type = "button";
    zurueck.addEventListener("click", function () { o.zurueck(); });
    var pfad = el("span", "sz-pfad"); pfad.textContent = o.pfad;
    var kopf = el("div", "sz-ort-kopf"); kopf.append(zurueck, pfad); ort.append(kopf);
    if (o.reiter && o.reiter.length > 1) {
      var reiter = el("div", "sz-reiter");
      o.reiter.forEach(function (r) {
        var b = el("button", r.hier ? "hier" : null); b.type = "button"; b.textContent = r.titel;
        if (r.zahl !== undefined && r.zahl !== null) { var zn = el("span", "sz-zahl" + (r.rot ? " rot" : "")); zn.textContent = r.zahl; b.append(zn); }
        b.addEventListener("click", function () { r.klick(); }); reiter.append(b);
      });
      ort.append(reiter);
    }
  }
  return { z: z, el: el, q: q, alle: alle, ruhig: ruhig, merke: merke, gemerkt: gemerkt, grund: grund, leiste: leiste, held: held, zentrale: zentrale, wegweiser: wegweiser };
};
