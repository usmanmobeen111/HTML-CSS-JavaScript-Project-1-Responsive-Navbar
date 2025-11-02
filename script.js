const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");

  hamburger.innerHTML = mobileMenu.classList.contains("active")
    ? `<i class="fa-solid fa-xmark"></i>`
    : `<i class="fa-solid fa-bars"></i>`;
});
