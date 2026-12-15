import "../scss/main.scss";

const burger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");
const navLinks = document.querySelectorAll(".header__link");

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = burger.classList.toggle("is-open");
    nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("is-open");
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

const featuredCards = document.querySelectorAll(".featured__card");

if (featuredCards.length) {
  featuredCards.forEach((card) => {
    const activateCard = () => {
      featuredCards.forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
    };

    card.addEventListener("mouseenter", activateCard);
    card.addEventListener("click", activateCard);
  });
}

const filterTabs = document.querySelectorAll(".collection__tab");
const productCards = document.querySelectorAll(".product-card");

if (filterTabs.length && productCards.length) {
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      const filter = tab.dataset.filter;

      productCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

const addButtons = document.querySelectorAll(".product-card__add");
addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("is-added");
    btn.textContent = btn.classList.contains("is-added") ? "✓" : "+";
  });
});
