export function initNavigation() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const backdrop = document.querySelector(".menu-backdrop");
  const themeToggle = document.querySelector(".theme-toggle");
  const main = document.querySelector("main");
  const footer = document.querySelector(".site-footer");
  const skipLink = document.querySelector(".skip-link");
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  if (!header || !toggle || !nav) return;

  const isMobileMenu = () => window.matchMedia("(max-width: 900px)").matches;
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  const setBackgroundInert = value => {
    if (main) main.inert = value;
    if (footer) footer.inert = value;
    if (skipLink) skipLink.inert = value;
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
    header.classList.remove("menu-is-open");
    document.body.classList.remove("menu-open");
    if (backdrop) backdrop.hidden = true;
    setBackgroundInert(false);
    if (restoreFocus) toggle.focus();
  };

  const openMenu = () => {
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
    nav.classList.add("is-open");
    header.classList.add("menu-is-open");
    document.body.classList.add("menu-open");
    if (backdrop) backdrop.hidden = false;
    setBackgroundInert(true);
    const firstLink = links.find(link => link.getClientRects().length > 0);
    firstLink?.focus();
  };

  toggle.addEventListener("click", () => {
    if (isOpen()) closeMenu({ restoreFocus: true });
    else openMenu();
  });

  backdrop?.addEventListener("click", () => closeMenu({ restoreFocus: true }));

  links.forEach(link => link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    closeMenu();
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
    history.replaceState(null, "", link.getAttribute("href"));
  }));

  document.addEventListener("click", event => {
    if (!isOpen()) return;
    const clickedInsideMenu = nav.contains(event.target);
    const clickedMenuControl = toggle.contains(event.target) || themeToggle?.contains(event.target);
    if (!clickedInsideMenu && !clickedMenuControl) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (!isOpen()) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu({ restoreFocus: true });
      return;
    }

    if (event.key !== "Tab" || !isMobileMenu()) return;
    const focusable = [...header.querySelectorAll('a[href], button:not([disabled])')]
      .filter(element => !element.hidden && element.tabIndex >= 0 && element.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (!isMobileMenu() && isOpen()) closeMenu();
  });

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
}
