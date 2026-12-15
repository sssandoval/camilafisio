/*
 * Interações do site — JavaScript puro, sem dependências.
 * Menu mobile (com fundo escurecido), cabeçalho ao rolar, link ativo,
 * revelação ao rolar, galeria (lightbox com <dialog>), ano no rodapé.
 */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---- Menu mobile ---------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu");
  var scrim = document.querySelector(".nav-scrim");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
    if (scrim) scrim.hidden = !open;
    doc.classList.toggle("menu-open", open);
    if (open) setTimeout(function () { var first = menu.querySelector("a"); if (first) first.focus(); }, 60);
  }
  /* Com o menu aberto, Tab circula só entre o botão e os links do menu */
  function trapMenu(e) {
    if (e.key !== "Tab" || !menu.classList.contains("is-open")) return;
    var f = [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll("a")));
    var i = f.indexOf(document.activeElement);
    e.preventDefault();
    var next = i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + f.length) % f.length;
    f[next].focus();
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    if (scrim) scrim.addEventListener("click", function () { setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
      trapMenu(e);
    });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---- Cabeçalho com sombra ao rolar ---------------------------- */
  var header = document.querySelector(".site-header");
  var ticking = false;
  function onScroll() {
    ticking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    /* Botão flutuante: some enquanto os botões do topo ou o painel de contato estão na tela */
    var wa = document.querySelector(".whatsapp-float");
    var alvos = [document.querySelector(".hero-ctas"), document.querySelector(".cta-panel")].filter(Boolean);
    if (wa && alvos.length) {
      var visiveis = new Set();
      var waObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) visiveis.add(en.target); else visiveis.delete(en.target); });
        wa.classList.toggle("is-hidden", visiveis.size > 0);
      }, { threshold: 0.2 });
      alvos.forEach(function (el) { waObs.observe(el); });
    }

    /* Link ativo: só seções com link no menu acendem; as demais apagam todos */
    var links = {};
    var alias = {};
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
      var extra = a.getAttribute("data-also");
      if (extra) alias[extra] = a.getAttribute("href").slice(1);
    });
    function setCurrent(id) {
      id = alias[id] || id;
      Object.keys(links).forEach(function (k) {
        if (k === id) links[k].setAttribute("aria-current", "location");
        else links[k].removeAttribute("aria-current");
      });
    }
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setCurrent(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

    /* Revelação ao rolar */
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var i = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = Math.min(i, 4) * 60 + "ms";
        el.classList.add("is-in");
        obs.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });

    /* Impressão: mostra tudo, mesmo o que ainda não foi revelado */
    window.addEventListener("beforeprint", function () {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Galeria ampliada ----------------------------------------- */
  var dlg = document.getElementById("lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  if (dlg && items.length && typeof dlg.showModal === "function") {
    var img = document.getElementById("lb-img");
    var cap = document.getElementById("lb-cap");
    var current = 0;
    var opener = null;

    function show(i) {
      current = (i + items.length) % items.length;
      var it = items[current];
      img.src = it.getAttribute("data-full");
      img.alt = it.querySelector("img").alt;
      cap.textContent = it.querySelector(".gallery-caption").textContent + " (" + (current + 1) + " de " + items.length + ")";
    }
    items.forEach(function (it, i) {
      it.setAttribute("aria-haspopup", "dialog");
      var dica = document.createElement("span");
      dica.className = "sr-only";
      dica.textContent = "Ampliar foto: ";
      it.insertBefore(dica, it.firstChild);
      it.addEventListener("click", function () { opener = it; show(i); dlg.showModal(); dlg.querySelector(".lb-close").focus(); });
    });
    dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    dlg.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.tagName === "FIGURE") dlg.close(); });
    dlg.addEventListener("close", function () { img.removeAttribute("src"); if (opener) opener.focus(); });

    var x0 = null;
    dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  } else {
    items.forEach(function (it) {
      it.addEventListener("click", function () { window.location.href = it.getAttribute("data-full"); });
    });
  }
})();
