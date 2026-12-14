/*
 * Interações do site — JavaScript puro, sem dependências (~3 KB).
 * Menu mobile, header ao rolar, link ativo, revelação ao rolar,
 * galeria (lightbox com <dialog>), ano no rodapé.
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
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("is-open") && !e.target.closest(".site-header")) setMenu(false);
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---- Header com sombra + WhatsApp some sobre o rodapé/contato --- */
  var header = document.querySelector(".site-header");
  var wa = document.querySelector(".whatsapp-float");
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
    /* Esconde o botão flutuante quando o bloco de contato está visível (evita CTA duplicado) */
    var contato = document.querySelector(".cta-panel");
    if (wa && contato) {
      new IntersectionObserver(function (entries) {
        wa.classList.toggle("is-hidden", entries[0].isIntersecting);
      }, { threshold: 0.2 }).observe(contato);
    }

    /* Link ativo no menu */
    var links = {};
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

    /* Revelação ao rolar */
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var sibs = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = Math.min(sibs, 4) * 70 + "ms";
        el.classList.add("is-in");
        obs.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Lightbox da galeria -------------------------------------- */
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
      var thumb = it.querySelector("img");
      img.src = it.getAttribute("data-full");
      img.alt = thumb.alt;
      cap.textContent = it.querySelector(".gallery-caption").textContent + " · " + (current + 1) + " de " + items.length;
    }
    items.forEach(function (it, i) {
      it.setAttribute("aria-haspopup", "dialog");
      it.addEventListener("click", function () {
        opener = it;
        show(i);
        dlg.showModal();
      });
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

    /* Gesto de arrastar no celular */
    var x0 = null;
    dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  } else {
    /* Navegadores sem <dialog>: abre a imagem direto */
    items.forEach(function (it) {
      it.addEventListener("click", function () { window.location.href = it.getAttribute("data-full"); });
    });
  }
})();
