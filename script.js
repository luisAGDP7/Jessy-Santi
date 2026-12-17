// Fecha de la boda: 3 de abril de 2027, 13:00 h (hora local del dispositivo).
const weddingDate = new Date(2027, 3, 3, 13, 0, 0);
const $ = (id) => document.getElementById(id);

function updateCountdown() {
  const diff = weddingDate.getTime() - Date.now();
  if (diff <= 0) {
    $("days").textContent = "000";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";
    $("countdown-note").textContent = "¡HOY CELEBRAMOS NUESTRO GRAN DÍA!";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("days").textContent = String(days).padStart(3, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

window.addEventListener("load", () => {
  setTimeout(() => $("preloader").classList.add("done"), 350);
});

// Reveal elements as the guest scrolls.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Gallery lightbox.
const lightbox = $("lightbox");
const lightboxImage = $("lightbox-image");
document.querySelectorAll(".gallery-item").forEach((button) => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.full;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
$("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// RSVP: paste the deployed Google Apps Script Web App URL here.
const SCRIPT_URL = "PEGA_AQUI_LA_URL_DE_TU_APPS_SCRIPT";

const attendance = $("attendance");
const guestsWrap = $("guests-wrap");
attendance.addEventListener("change", () => {
  const attending = attendance.value === "Sí asistiré";
  guestsWrap.hidden = !attending;
  $("guest-count").required = attending;
});

$("rsvp-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = $("form-status");
  const button = document.querySelector(".submit-button");
  if (!SCRIPT_URL.startsWith("https://script.google.com/macros/s/")) {
    status.textContent = "El formulario está diseñado; falta conectar la hoja de respuestas de los novios.";
    return;
  }
  const data = {
    nombre: $("guest-name").value.trim(),
    asistencia: attendance.value,
    personas: attendance.value === "Sí asistiré" ? $("guest-count").value : "0",
    mensaje: $("message").value.trim(),
    fechaRegistro: new Date().toISOString()
  };
  button.disabled = true;
  status.textContent = "Enviando tu confirmación…";
  try {
    // no-cors evita bloquear el envío por la política CORS de Apps Script.
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: new URLSearchParams(data).toString()
    });
    status.textContent = "¡Gracias! Tu respuesta fue enviada. ❤️";
    $("rsvp-form").reset();
    guestsWrap.hidden = false;
  } catch (error) {
    status.textContent = "No se pudo enviar. Inténtalo de nuevo o contacta a los novios.";
  } finally {
    button.disabled = false;
  }
});
