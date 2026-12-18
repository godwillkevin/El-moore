const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const yearLabel = document.querySelector("[data-year]");
const contactInterest = document.querySelector(".contact-interest");

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (contactInterest) {
  const interestNames = {
    buying: "Buying property",
    selling: "Selling property",
    renting: "Finding a rental",
    planning: "Property planning"
  };
  const selectedInterest = new URLSearchParams(window.location.search).get("interest");
  if (selectedInterest && interestNames[selectedInterest]) {
    contactInterest.textContent = `You selected: ${interestNames[selectedInterest]}.`;
    contactInterest.hidden = false;
  }
}

if (menuButton && navigation) {
  function closeMenu() {
    navigation.classList.remove("is-open");
    navigation.inert = true;
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  }

  function openMenu() {
    navigation.classList.add("is-open");
    navigation.inert = false;
    document.body.classList.add("menu-open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation menu");
    navigation.querySelector("a").focus();
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen) closeMenu();
    else openMenu();
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen && !navigation.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }

    if (event.key === "Tab" && menuButton.getAttribute("aria-expanded") === "true") {
      const links = [...navigation.querySelectorAll("a")];
      const firstLink = links[0];
      const lastLink = links[links.length - 1];

      if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault();
        menuButton.focus();
      } else if (!event.shiftKey && document.activeElement === menuButton) {
        event.preventDefault();
        firstLink.focus();
      } else if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        firstLink.focus();
      } else if (event.shiftKey && document.activeElement === menuButton) {
        event.preventDefault();
        lastLink.focus();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 950 && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
    }
  });

  navigation.inert = window.innerWidth <= 950;
}
