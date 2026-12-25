(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
  var reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var deux = function (n) { return String(n).padStart(2, "0"); };
  function creer(tag, props) { return Object.assign(document.createElement(tag), props || {}); }

  /* ---------- Infos de config.js ---------- */
  $$("[data-txt]").forEach(function (el) { var v = S[el.dataset.txt]; if (v) el.textContent = v; });
  if (S.telephone) $$("[data-tel]").forEach(function (a) {
    a.href = "tel:" + S.telephone.replace(/\s/g, "").replace(/^0/, "+33");
    if (/^[\d\s]+$/.test(a.textContent)) a.textContent = S.telephone;
  });
  if (S.adresse) {
    var lieu = encodeURIComponent("Meggy Beauty, " + S.adresse);
    $("[data-carte]").replaceChildren(creer("iframe", { title: "Plan d’accès à Meggy Beauty", loading: "lazy", src: "https://www.google.com/maps?output=embed&hl=fr&z=17&q=" + lieu }));
    $$("[data-itineraire]").forEach(function (it) { it.href = "https://www.google.com/maps/dir/?api=1&destination=" + lieu; it.hidden = false; });
  }

  /* ---------- Note Booksy ---------- */
  if (S.noteBooksy) $$(".note-booksy").forEach(function (n) {
    $("[data-note]", n).textContent = S.noteBooksy.note;
    $("[data-note-nombre]", n).textContent = S.noteBooksy.avis + " avis";
    n.setAttribute("aria-label", "Noté " + S.noteBooksy.note + " sur 5, " + S.noteBooksy.avis + " avis sur Booksy");
  });

  /* ---------- Réservation : choix du soin, puis agenda Booksy ----------
     Le module intégré de Booksy fait 770 px de large par défaut et renvoie des
     erreurs JS : on ouvre leur vraie page, plus sûre sur téléphone.
     Les lignes reprennent les catégories de la section Tarifs. */
  if (S.reservation) {
    var outil = $("[data-outil]");
    var versAgenda = function (classe, texte) { return creer("a", { className: classe, href: S.reservation, target: "_blank", rel: "noopener", textContent: texte }); };
    var soins = creer("ul", { className: "reservation__soins" });
    $$("#tarifs details summary span").forEach(function (nom) {
      var li = creer("li"); li.append(versAgenda("", nom.textContent)); soins.append(li);
    });
    var pied = creer("div", { className: "reservation__pied" });
    pied.append(versAgenda("btn", "Choisir mon créneau"), creer("small", { textContent: "L’agenda s’ouvre sur Booksy, dans un nouvel onglet." }));
    outil.replaceChildren(creer("h3", { textContent: "Quel soin vous ferait plaisir\u00a0?" }), soins, pied);
    outil.classList.add("rempli");
  }
  if (S.instagram) { var il = $("[data-insta-lien]"); il.href = S.instagram; il.hidden = false; $("[data-insta-todo]").remove(); }
  if (S.instagramWidget) {
    var w = $("[data-insta]"); w.classList.add("rempli");
    var bloc = creer("div", { className: S.instagramWidget }); bloc.setAttribute("data-elfsight-app-lazy", "");
    w.replaceChildren(bloc);
    document.body.append(creer("script", { src: "https://elfsightcdn.com/platform.js", async: true }));
  }

  /* ---------- Cartes cadeaux ---------- */
  if (S.cartesLien) {
    var cl = $("[data-cadeau]"); cl.href = S.cartesLien; cl.target = "_blank"; cl.rel = "noopener"; cl.textContent = "Offrir une carte cadeau";
  }
  if (S.cartesConditions) $("[data-conditions]").textContent = S.cartesConditions;
  if (S.cartesCadeaux && S.cartesCadeaux.length) {
    var choix = S.cartesCadeaux.map(function (m) {
      var b = creer("button", { type: "button", textContent: m + " €" });
      b.addEventListener("click", function () { choisir(b); });
      return b;
    });
    var choisir = function (b) {
      choix.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      $("[data-carte-montant]").textContent = b.textContent;
      var cc = $("[data-carte-cadeau]");
      cc.classList.remove("brille"); void cc.offsetWidth; cc.classList.add("brille");
    };
    $("[data-montants]").replaceChildren.apply($("[data-montants]"), choix);
    choisir(choix[Math.min(3, choix.length - 1)]);
  }

  /* ---------- Menu mobile ---------- */
  var menu = $("[data-menu]");
  $("[data-menu-ouvrir]").addEventListener("click", function () { menu.showModal(); });
  menu.addEventListener("click", function (e) {
    if (e.target === menu || e.target.closest("a, [data-menu-fermer]")) menu.close();
  });

  /* ---------- Lien vers un tarif : la catégorie s'ouvre ---------- */
  function ouvrirTarif(hash) {
    var d = /^#tarif-/.test(hash) && document.getElementById(hash.slice(1));
    if (d) d.open = true;
  }
  document.addEventListener("click", function (e) { var a = e.target.closest('a[href^="#tarif-"]'); if (a) ouvrirTarif(a.hash); });
  ouvrirTarif(location.hash);

  /* ---------- Horaires : jour en cours ---------- */
  var jour = $('[data-jour="' + new Date().getDay() + '"]');
  if (jour) jour.classList.add("aujourdhui");

  /* ---------- Apparitions et barre rapide ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$("[data-r]").forEach(function (el) { io.observe(el); });
  new IntersectionObserver(function (es) {
    $("[data-rapide]").classList.toggle("visible", !es[0].isIntersecting);
  }).observe($(".accueil__texte .actions"));

  /* ---------- Header transparent en haut de page ---------- */
  var tete = $(".tete");
  var enHaut = function () { tete.classList.toggle("tete--haut", scrollY < 40); };
  addEventListener("scroll", enHaut, { passive: true }); enHaut();

  /* ---------- Vidéo immersive ---------- */
  if (S.video) {
    var zone = $("[data-video]");
    var v = creer("video", { muted: true, loop: true, playsInline: true, preload: "none", poster: S.videoAffiche || "", src: S.video });
    v.setAttribute("aria-label", "Gestes de soin en gros plan : visage, massage, ongles");
    var bv = creer("button", { type: "button", className: "btn btn--petit", textContent: "Lire" });
    var voulu = !reduit;
    var maj = function () { bv.textContent = v.paused ? "Lire" : "Pause"; };
    v.addEventListener("play", maj); v.addEventListener("pause", maj);
    bv.addEventListener("click", function () { voulu = v.paused; if (voulu) v.play(); else v.pause(); });
    zone.replaceChildren(v, bv);
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && voulu) v.play().catch(maj); else v.pause();
    }, { threshold: .25 }).observe(zone);
  }

  /* ---------- Défilé des styles ----------
     Sans vidéo : quatre emplacements qui s'enchaînent sous un voile clair.
     Avec vidéo : lecture jusqu'à l'arrêt suivant, puis retour au début sous le voile. */
  (function () {
    var sec = $("[data-defile]"), scene = $(".defile__scene", sec), poses = $$(".defile__pose", sec);
    var bouton = $("[data-defile-suivant]", sec), num = $("[data-defile-numero]", sec);
    var conf = S.defile || {}, i = 0, occupe = false;
    var attendre = function (ms) { return new Promise(function (r) { setTimeout(r, reduit ? 0 : ms); }); };
    function etat(o) { occupe = o; bouton.setAttribute("aria-disabled", o); num.textContent = deux(i + 1); }

    if (!conf.video) {
      bouton.addEventListener("click", function () {
        if (occupe) return;
        etat(true); sec.classList.add("passe");
        attendre(400).then(function () {
          poses[i].classList.remove("est-la"); i = (i + 1) % poses.length; poses[i].classList.add("est-la");
          sec.classList.remove("passe"); etat(false);
        });
      });
      return;
    }

    var arrets = conf.arrets || [null];
    num.parentNode.lastChild.textContent = " / " + deux(arrets.length);
    var v = creer("video", { muted: true, playsInline: true, preload: "metadata", src: conf.video });
    v.setAttribute("aria-label", "Quatre styles d’ongles présentés l’un après l’autre");
    poses.forEach(function (p) { p.remove(); });
    scene.prepend(v);
    function chercher(t) {
      return new Promise(function (r) {
        if (Math.abs(v.currentTime - t) < .01) return r();
        v.addEventListener("seeked", r, { once: true }); v.currentTime = t;
      });
    }
    function aller(n) {
      i = n; etat(true);
      var cible = arrets[n] === null ? v.duration - .06 : arrets[n];
      var fini = false;
      var fin = function () { if (!fini) { fini = true; v.pause(); etat(false); } };
      if (reduit) return chercher(cible).then(fin);
      v.play().catch(function () { chercher(cible).then(fin); });
      (function suivre() {
        if (fini) return;
        if (v.currentTime >= cible - .02 || v.ended) fin(); else requestAnimationFrame(suivre);
      })();
    }
    bouton.addEventListener("click", function () {
      if (occupe) return;
      if (i < arrets.length - 1) return aller(i + 1);
      etat(true); sec.classList.add("passe");
      attendre(450).then(function () { return chercher(0); }).then(function () { sec.classList.remove("passe"); aller(0); });
    });
    etat(true);
    var obs = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      obs.disconnect();
      if (v.readyState >= 1) aller(0); else v.addEventListener("loadedmetadata", function () { aller(0); }, { once: true });
    }, { threshold: .4 });
    obs.observe(scene);
  })();

  /* ---------- Pile de photos à glisser ---------- */
  (function () {
    var pile = $("[data-pile]"), cartes = $$(".pile__carte", pile), n = cartes.length;
    var ordre = cartes.slice(), angles = [-3, 5, -6, 3, 7, -4], occupe = false, depart = null;
    var pose = function (c, x, y, r, s) {
      c.style.setProperty("--x", x + "px"); c.style.setProperty("--y", y + "px");
      c.style.setProperty("--r", r + "deg"); c.style.setProperty("--s", s);
    };
    function disposer() {
      ordre.forEach(function (c, k) {
        var p = Math.min(k, 4), a = angles[cartes.indexOf(c) % angles.length];
        c.style.zIndex = n - k; c.style.opacity = k > 4 ? 0 : 1;
        c.toggleAttribute("inert", k > 0);
        pose(c, p * 16, p * -11, k ? a : a * .35, 1 - p * .045);
      });
      $("[data-pile-numero]").textContent = deux(cartes.indexOf(ordre[0]) + 1);
      $("[data-pile-legende]").textContent = ordre[0].dataset.legende;
    }
    function jeter(sens, y) {
      if (occupe) return;
      occupe = true;
      var c = ordre[0];
      c.classList.add("jetee");
      pose(c, sens * pile.offsetWidth * .85, y || 0, sens * 24, 1);
      setTimeout(function () { c.classList.remove("jetee"); ordre.push(ordre.shift()); disposer(); occupe = false; }, reduit ? 0 : 320);
    }
    function rappeler() {
      if (occupe) return;
      var c = ordre.pop(); ordre.unshift(c);
      c.classList.add("tenue"); c.style.zIndex = n + 1; pose(c, -pile.offsetWidth * .85, -30, -22, 1);
      void c.offsetWidth; c.classList.remove("tenue"); disposer();
    }
    pile.addEventListener("pointerdown", function (e) {
      if (occupe || e.button || !ordre[0].contains(e.target)) return;
      depart = { x: e.clientX, y: e.clientY, t: performance.now(), c: ordre[0] };
      depart.c.setPointerCapture(e.pointerId); depart.c.classList.add("tenue");
    });
    pile.addEventListener("pointermove", function (e) {
      if (!depart) return;
      var dx = e.clientX - depart.x; pose(depart.c, dx, (e.clientY - depart.y) * .5, dx * .06, 1);
    });
    function lacher(e) {
      if (!depart) return;
      var dx = e.clientX - depart.x, dy = (e.clientY - depart.y) * .5, v = dx / Math.max(1, performance.now() - depart.t);
      depart.c.classList.remove("tenue"); depart = null;
      if (e.type === "pointerup" && (Math.abs(dx) > 80 || Math.abs(v) > .6 && Math.abs(dx) > 20)) jeter(Math.sign(dx), dy); else disposer();
    }
    pile.addEventListener("pointerup", lacher); pile.addEventListener("pointercancel", lacher);
    pile.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); jeter(-1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); rappeler(); }
    });
    $("[data-pile-suiv]").addEventListener("click", function () { jeter(-1); });
    $("[data-pile-prec]").addEventListener("click", rappeler);
    $("[data-pile-total]").textContent = deux(n);
    disposer();
  })();

  /* ---------- Mur d'avis ---------- */
  (function () {
    var mur = $("[data-mur]"), scene = $(".mur__scene", mur), COLS = 5;
    var vides = !(S.avis && S.avis.length);
    var liste = vides ? Array.from({ length: 20 }, function () { return { nom: "Avis à venir", date: "à recopier de Google", texte: "" }; }) : S.avis;
    function carte(a) {
      var f = creer("figure", { className: "mot" + (a.texte ? "" : " mot--vide") });
      var cap = creer("figcaption"), qui = creer("span");
      qui.append(creer("strong", { textContent: a.nom }), creer("small", { textContent: a.date || "" }));
      var rond = creer("span", { textContent: a.texte && !a.photo ? a.nom.charAt(0) : "" });
      if (a.photo) rond.append(creer("img", { src: a.photo, alt: "", width: 48, height: 48 }));
      cap.append(rond, qui);
      f.append(cap);
      if (a.note) { var e = creer("div", { className: "mot__etoiles", textContent: "★".repeat(a.note) }); e.setAttribute("role", "img"); e.setAttribute("aria-label", a.note + " étoiles sur 5"); f.append(e); }
      f.append(creer("blockquote", { textContent: a.texte }));
      return f;
    }
    for (var c = 0; c < COLS; c++) {
      var col = creer("div", { className: "mur__col" }), piste = creer("div", { className: "mur__piste" });
      /* au moins 6 cartes par colonne, décalées, même avec peu d'avis */
      var parCol = Math.max(6, Math.ceil(liste.length / COLS));
      for (var k = 0; k < parCol; k++) piste.append(carte(liste[(c * 3 + k) % liste.length]));
      var copie = piste.cloneNode(true); copie.setAttribute("aria-hidden", "true");
      if (c * 3 + parCol - 3 >= liste.length || vides) piste.setAttribute("aria-hidden", "true");
      col.append(piste, copie, copie.cloneNode(true)); scene.append(col); /* 3 copies : jamais de trou en bas */
    }
    var b = $("[data-avis-pause]");
    b.addEventListener("click", function () { b.textContent = mur.classList.toggle("pause") ? "Relancer" : "Mettre en pause"; });
    if (S.avisLien) { var l = $("[data-avis-lien]"); l.href = S.avisLien; l.hidden = false; }
  })();

  /* ---------- Paillettes au clic ----------
     Une fine poussière qui scintille : chaque grain passe du doré au blanc
     comme s'il tournait dans la lumière, avec quelques éclats en étoile. */
  if (!reduit) (function () {
    var toile = creer("canvas", { className: "paillettes" }), x = toile.getContext("2d");
    toile.setAttribute("aria-hidden", "true");
    var grains = [], actif = false, avant = 0;
    var teintes = ["#B8892B", "#D4A94A", "#C98F7F", "#E0BE6A", "#A9782A"];
    function taille() {
      var d = Math.min(devicePixelRatio || 1, 2);
      toile.width = innerWidth * d; toile.height = innerHeight * d; x.setTransform(d, 0, 0, d, 0, 0);
    }
    function etoile(g, r, a) {
      x.globalAlpha = a * .35;
      var halo = x.createRadialGradient(g.x, g.y, 0, g.x, g.y, r * 1.1);
      halo.addColorStop(0, "#F3D98F"); halo.addColorStop(1, "rgba(243,217,143,0)");
      x.fillStyle = halo; x.beginPath(); x.arc(g.x, g.y, r * 1.1, 0, 7); x.fill();
      x.globalAlpha = a; x.fillStyle = "#C2922F"; x.beginPath();
      for (var k = 0; k < 4; k++) {
        var t = k * Math.PI / 2;
        x.lineTo(g.x + Math.cos(t) * r, g.y + Math.sin(t) * r);
        x.lineTo(g.x + Math.cos(t + .785) * r * .1, g.y + Math.sin(t + .785) * r * .1);
      }
      x.fill();
      x.fillStyle = "#FFFDF5"; x.beginPath(); x.arc(g.x, g.y, r * .16, 0, 7); x.fill();
    }
    function image(t) {
      var dt = Math.max(0, Math.min((t - avant) / 1000, .04)); avant = t;
      x.clearRect(0, 0, innerWidth, innerHeight);
      grains = grains.filter(function (g) { return (g.age += dt) < g.vie; });
      grains.forEach(function (g) {
        if (g.age < 0) return;
        var f = Math.pow(.05, dt); g.vx *= f; g.vy = g.vy * f + (g.etoile ? 0 : 34 * dt);
        g.x += g.vx * dt; g.y += g.vy * dt;
        var p = g.age / g.vie, eclat = .5 + .5 * Math.sin(g.phase + g.age * g.rythme);
        var a = Math.min(1, p * 10) * (1 - p * p);
        if (g.etoile) return etoile(g, g.r * Math.sin(Math.PI * p) * (.75 + .25 * eclat), a);
        x.globalAlpha = a * (.35 + .65 * eclat);
        x.fillStyle = eclat > .86 ? "#FFF9E6" : g.teinte;
        x.beginPath(); x.arc(g.x, g.y, g.r * (.65 + .5 * eclat), 0, 7); x.fill();
      });
      if (grains.length) requestAnimationFrame(image);
      else { actif = false; toile.remove(); }
    }
    document.addEventListener("click", function (e) {
      if (!e.clientX && !e.clientY) return; /* clic au clavier */
      for (var i = 0; i < 52; i++) {
        var ang = Math.random() * 6.283, v = 30 + Math.pow(Math.random(), 1.6) * 210, et = i < 5;
        var ecart = et ? 10 + Math.random() * 34 : 0;
        grains.push({
          x: e.clientX + Math.cos(ang) * ecart, y: e.clientY + Math.sin(ang) * ecart,
          vx: et ? 0 : Math.cos(ang) * v, vy: et ? 0 : Math.sin(ang) * v - 20,
          r: et ? 6 + Math.random() * 6 : .5 + Math.random() * 1.1, etoile: et,
          age: et ? -Math.random() * .35 : 0, vie: et ? .55 + Math.random() * .3 : .7 + Math.random() * .8,
          phase: Math.random() * 6.283, rythme: 9 + Math.random() * 14, teinte: teintes[i % teintes.length]
        });
      }
      if (!actif) {
        actif = true; document.body.append(toile); taille();
        avant = performance.now(); requestAnimationFrame(image);
      }
    });
    addEventListener("resize", function () { if (actif) taille(); });
  })();
})();
