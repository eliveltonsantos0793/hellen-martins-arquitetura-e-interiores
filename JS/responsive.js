export function initResponsiveBehaviors() {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!motionPreference.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
  }

  const onMotionChange = event => {
    if (event.matches) {
      document.documentElement.classList.remove("js-motion");
      document.querySelectorAll("[data-reveal]").forEach(element => element.classList.add("is-visible"));
    }
  };
  if (typeof motionPreference.addEventListener === "function") motionPreference.addEventListener("change", onMotionChange);
  else if (typeof motionPreference.addListener === "function") motionPreference.addListener(onMotionChange);

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}