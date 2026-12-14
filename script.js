// Автоматически подставляет текущий год в футер
document.getElementById("year").textContent = new Date().getFullYear();

// Плавное появление разделов при загрузке страницы
document.querySelectorAll("section").forEach((el, i) => {
  el.style.opacity = 0;
  el.style.transform = "translateY(16px)";
  el.style.transition = "opacity .5s ease, transform .5s ease";
  setTimeout(() => {
    el.style.opacity = 1;
    el.style.transform = "none";
  }, 150 * (i + 1));
});
