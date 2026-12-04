const STORAGE_KEY = "hm-theme";

export function initTheme() {
  const button = document.querySelector(".theme-toggle");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (!button) return;

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(STORAGE_KEY);
  } catch (_) {
    // A alternância continua funcional mesmo quando o armazenamento está indisponível.
  }

  const initialTheme = savedTheme === "dark" ? "dark" : "light";

  const applyTheme = theme => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    button.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
    button.setAttribute("title", isDark ? "Ativar tema claro" : "Ativar tema escuro");
    button.setAttribute("aria-pressed", String(isDark));
    if (metaThemeColor) metaThemeColor.content = isDark ? "#191817" : "#F8F6F2";
  };

  applyTheme(initialTheme);

  button.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch (_) {
      // Sem persistência, o tema escolhido permanece ativo até a página ser fechada.
    }
  });
}
