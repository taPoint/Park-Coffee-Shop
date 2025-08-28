document.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("loaded");

  // Инициализация анимаций появления
  initializeScrollAnimations();

  // Инициализация анимаций для страницы меню
  if (document.body.classList.contains("menu")) {
    initializeMenuAnimations();
  }
});

function initializeScrollAnimations() {
  // Настройки для Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  // Создаем observer для анимаций
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        // Прекращаем наблюдение после анимации
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Добавляем классы анимаций к элементам
  addAnimationClasses();

  // Запускаем наблюдение за всеми анимируемыми элементами
  const animatedElements = document.querySelectorAll(
    ".fade-in, .fade-in-left, .fade-in-right, .fade-in-scale"
  );

  animatedElements.forEach((el) => {
    animationObserver.observe(el);
  });
}

function addAnimationClasses() {
  // Заголовки и подзаголовки секций
  const sectionTitles = document.querySelectorAll(
    ".drinks__title, .atmosphere__title, .offers__title"
  );
  const sectionSubtitles = document.querySelectorAll(
    ".drinks__subtitle, .atmosphere__subtitle, .offers__subtitle"
  );

  sectionTitles.forEach((title) => title.classList.add("fade-in"));
  sectionSubtitles.forEach((subtitle) =>
    subtitle.classList.add("fade-in", "delay-1")
  );

  // Карточки напитков
  const drinkCards = document.querySelectorAll(".drinks__card");
  drinkCards.forEach((card, index) => {
    card.classList.add("fade-in-scale");
    if (index < 6) card.classList.add(`delay-${index + 1}`);
  });

  // Карточки атмосферы
  const atmosphereCards = document.querySelectorAll(".atmosphere__card");
  atmosphereCards.forEach((card, index) => {
    card.classList.add("fade-in");
    if (index < 6) card.classList.add(`delay-${index + 1}`);
  });

  // Информационные карточки
  const infoCards = document.querySelectorAll(".info__card");
  infoCards.forEach((card, index) => {
    if (card.classList.contains("info__card--main")) {
      card.classList.add("fade-in-scale");
    } else {
      card.classList.add("fade-in");
      if (index < 6) card.classList.add(`delay-${index + 1}`);
    }
  });

  // Карточки предложений
  const offerCards = document.querySelectorAll(".offers__card");
  offerCards.forEach((card, index) => {
    card.classList.add("fade-in-scale");
    if (index < 6) card.classList.add(`delay-${index + 1}`);
  });

  // Кнопки предложений
  const offerActions = document.querySelector(".offers__actions");
  if (offerActions) {
    offerActions.classList.add("fade-in", "delay-4");
  }

  // Футер
  const footer = document.querySelector(".footer");
  if (footer) {
    footer.classList.add("fade-in");
  }
}

const cardsContainer = document.querySelector(".atmosphere__cards");
const leftArrow = document.querySelector(".atmosphere__arrow--left");
const rightArrow = document.querySelector(".atmosphere__arrow--right");
const dots = document.querySelectorAll(".atmosphere__dot");

if (cardsContainer && leftArrow && rightArrow && dots.length) {
  const card = cardsContainer.querySelector(".atmosphere__card");
  const gap = 24;
  const scrollStep = card.offsetWidth + gap; // шаг для стрелок
  const dotStep = scrollStep * 0.5; // шаг для точек

  function updateActiveDot(index) {
    dots.forEach((dot) => dot.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
  }

  function smoothScrollTo(container, target, duration = 750, callback) {
    const start = container.scrollLeft;
    const change = target - start;
    const startTime = performance.now();

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease =
        progress < 0.5
          ? 2 * progress * progress
          : -1 + (4 - 2 * progress) * progress;

      container.scrollLeft = start + change * ease;

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        if (callback) callback();
      }
    }

    requestAnimationFrame(animate);
  }

  rightArrow.addEventListener("click", () => {
    const targetPos = cardsContainer.scrollLeft + scrollStep;
    smoothScrollTo(cardsContainer, targetPos, 750, () => {
      const dotIndex = Math.round(targetPos / dotStep);
      updateActiveDot(Math.min(dotIndex, dots.length - 1));
    });
  });

  leftArrow.addEventListener("click", () => {
    const targetPos = cardsContainer.scrollLeft - scrollStep;
    smoothScrollTo(cardsContainer, targetPos, 750, () => {
      const dotIndex = Math.round(targetPos / dotStep);
      updateActiveDot(Math.max(dotIndex, 0));
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = parseInt(dot.dataset.index);
      const targetPos = index * dotStep;
      smoothScrollTo(cardsContainer, targetPos, 750, () =>
        updateActiveDot(index)
      );
    });
  });
}
function initializeMenuAnimations() {
  // Настройки для Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  // Создаем observer для анимаций меню
  const menuAnimationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        // Прекращаем наблюдение после анимации
        menuAnimationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Добавляем классы анимаций к элементам меню
  addMenuAnimationClasses();

  // Запускаем наблюдение за всеми анимируемыми элементами
  const animatedElements = document.querySelectorAll(
    ".fade-in, .fade-in-left, .fade-in-right, .fade-in-scale"
  );

  animatedElements.forEach((el) => {
    menuAnimationObserver.observe(el);
  });
}

function addMenuAnimationClasses() {
  // Заголовки секций меню
  const menuSectionTitles = document.querySelectorAll(".menu-section__title");
  const menuSectionSubtitles = document.querySelectorAll(
    ".menu-section__subtitle"
  );

  menuSectionTitles.forEach((title) => title.classList.add("fade-in"));
  menuSectionSubtitles.forEach((subtitle) =>
    subtitle.classList.add("fade-in", "delay-1")
  );

  // Элементы меню (карточки напитков)
  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach((item, index) => {
    item.classList.add("fade-in-scale");
    if (index < 6) item.classList.add(`delay-${index + 1}`);
  });

  // Футер меню
  const menuFooter = document.querySelector(".menu-footer");
  if (menuFooter) {
    menuFooter.classList.add("fade-in");
  }
}
