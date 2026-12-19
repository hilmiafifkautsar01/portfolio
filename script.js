(() => {
  "use strict";

  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const mobileQuery = window.matchMedia("(max-width: 760px)");

  const STORAGE_KEY = "hilmi-portfolio-theme";
  const DEFAULT_THEME = "dark";

  function getStoredTheme() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "light" || stored === "dark" ? stored : DEFAULT_THEME;
    } catch (error) {
      return DEFAULT_THEME;
    }
  }

  function setTheme(theme, persist = false) {
    const safeTheme = theme === "light" ? "light" : "dark";
    root.dataset.theme = safeTheme;

    if (themeButton) {
      const nextTheme = safeTheme === "dark" ? "light" : "dark";
      themeButton.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      themeButton.setAttribute("title", `Switch to ${nextTheme} theme`);
      themeButton.setAttribute("aria-pressed", String(safeTheme === "light"));
    }

    if (themeMeta) {
      themeMeta.setAttribute("content", safeTheme === "dark" ? "#081629" : "#f5f8fc");
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, safeTheme);
      } catch (error) {
        // The theme remains active for this visit if storage is unavailable.
      }
    }
  }

  setTheme(getStoredTheme());

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme, true);
    });
  }

  function setMenuOpen(isOpen) {
    if (!menuButton || !primaryNav) return;
    const shouldOpen = Boolean(isOpen && mobileQuery.matches);
    primaryNav.classList.toggle("is-open", shouldOpen);
    menuButton.setAttribute("aria-expanded", String(shouldOpen));
    menuButton.setAttribute("aria-label", shouldOpen ? "Close navigation menu" : "Open navigation menu");
  }

  if (menuButton && primaryNav) {
    menuButton.addEventListener("click", () => {
      setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!primaryNav.contains(event.target) && !menuButton.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    const handleViewportChange = () => setMenuOpen(false);
    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleViewportChange);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(handleViewportChange);
    }
  }

  // Keep native project disclosures accessible; the browser handles keyboard interaction.
  document.querySelectorAll(".project-details").forEach((details) => {
    details.addEventListener("toggle", () => {
      const summary = details.querySelector("summary");
      if (summary) summary.setAttribute("aria-expanded", String(details.open));
    });
    const summary = details.querySelector("summary");
    if (summary) summary.setAttribute("aria-expanded", String(details.open));
  });
})();
