document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".header__burger");
  const mobileMenu = document.querySelector(".header__mobile-menu");

  burger.addEventListener("click", function () {
    this.classList.toggle("header__burger--active");
    mobileMenu.classList.toggle("header__mobile-menu--active");

    // Блокировка скролла при открытом меню
    document.body.style.overflow = mobileMenu.classList.contains(
      "header__mobile-menu--active"
    )
      ? "hidden"
      : "";
  });

  // Закрытие меню при клике на ссылку
  const mobileLinks = document.querySelectorAll(".header__mobile-link");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", function () {
      burger.classList.remove("header__burger--active");
      mobileMenu.classList.remove("header__mobile-menu--active");
      document.body.style.overflow = "";
    });
  });
});
