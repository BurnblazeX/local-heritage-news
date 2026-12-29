document.addEventListener("DOMContentLoaded", () => {
  // 1. Live date in the utility bar (Malaysia locale)
  const dateEl = document.getElementById("edition-date");
  if (dateEl) {
    const formatted = new Intl.DateTimeFormat("en-MY", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
    dateEl.textContent = formatted;
  }

  // 2. Mobile navigation drawer
  const navToggle = document.getElementById("nav-toggle");
  const navList = document.getElementById("nav-list");

  if (navToggle && navList) {
    const closeMenu = () => {
      navList.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "Menu";
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "Close" : "Menu";
    });

    // Close when clicking a link or outside the nav
    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav-wrap")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // 3. Reading progress bar (activates automatically on article pages)
  const progressBar = document.getElementById("reading-progress");
  const articleBody = document.querySelector("[data-article-body]");

  if (progressBar && articleBody) {
    const updateProgress = () => {
      const rect = articleBody.getBoundingClientRect();
      const total = articleBody.offsetHeight - window.innerHeight * 0.5;
      if (total <= 0) {
        progressBar.style.width = "100%";
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top + window.innerHeight * 0.15, 0), total);
      progressBar.style.width = `${(scrolled / total) * 100}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }
});