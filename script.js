const WHATSAPP_NUMBER = "5511910356951";// numero da naty minha prima

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function openWhatsApp(service) {
  const text = `Olá! Vi seu site e gostaria de saber se tem horário disponível para *${service}*.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Delegação de eventos: um único listener atende todos os botões do WhatsApp,
// inclusive os que são atualizados dinamicamente (como o botão do lightbox).
document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-whatsapp]");
  if (trigger) openWhatsApp(trigger.dataset.whatsapp);
});

const navbar = $("#navbar");
const navLinks = $("#navLinks");
const menuToggle = $("#menuToggle");

function handleScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 16);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") setMenu(false);
});

// Destaca no menu a seção que está ocupando a região central da tela.
// O rootMargin cria uma faixa estreita no meio da viewport como gatilho.
const navAnchors = $$(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

$$("main section[id]").forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

$$(".reveal").forEach((el) => revealObserver.observe(el));

const tabs = $$(".tab-btn");
const priceCards = $$(".price-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.category;

    tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    priceCards.forEach((card) => {
      card.classList.toggle("hidden", card.dataset.type !== category);
    });
  });
});

const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbTitle = $("#lbTitle");
const lbDesc = $("#lbDesc");
const lbBook = $("#lbBook");
const photos = $$(".gallery-card");

let currentIndex = 0;
let lastFocused = null;

function showPhoto(index) {
  currentIndex = (index + photos.length) % photos.length;

  const card = photos[currentIndex];
  const img = card.querySelector("img");

  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbTitle.textContent = card.dataset.title;
  lbDesc.textContent = card.dataset.desc;
  lbBook.dataset.whatsapp = card.dataset.title;
}

function openLightbox(index) {
  lastFocused = document.activeElement;
  showPhoto(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#lbClose").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocused?.focus();
}

photos.forEach((card, index) => {
  card.addEventListener("click", () => openLightbox(index));
});

$("#lbPrev").addEventListener("click", () => showPhoto(currentIndex - 1));
$("#lbNext").addEventListener("click", () => showPhoto(currentIndex + 1));
$("#lbClose").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
    if (lightbox.classList.contains("open")) closeLightbox();
    return;
  }

  if (!lightbox.classList.contains("open")) return;
  if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
});

$("#year").textContent = new Date().getFullYear();