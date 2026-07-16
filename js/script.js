const TELEGRAM_USERNAME = "kaizerdev";

document.querySelectorAll(".tg-link").forEach((link) => {
  link.href = `https://t.me/${TELEGRAM_USERNAME}`;
});

// Автоматически выводим текущий год в подвале.
document.getElementById("year").textContent = new Date().getFullYear();

// Меняем фон шапки после начала прокрутки страницы.
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

// Открытие и закрытие мобильного меню.
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// Плавно показываем блоки, когда они попадают в область экрана.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
