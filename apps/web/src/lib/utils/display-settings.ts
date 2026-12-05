// Reader display preferences, kept per device: theme, text size and Arabic
// size. Each is applied to <html> (the dark class, data-text-size,
// data-arabic-size), and globals.css turns the sizes into font sizes.

export type DisplaySetting = "text-size" | "arabic-size";

export type DisplaySize = "normal" | "large" | "xlarge";

export const DISPLAY_SIZES: { value: DisplaySize; label: string }[] = [
  { value: "normal", label: "Standar" },
  { value: "large", label: "Besar" },
  { value: "xlarge", label: "Sangat besar" },
];

declare global {
  interface Window {
    /** Defined by DISPLAY_SETTINGS_SCRIPT; re-applies every saved setting. */
    __applyDisplay?: () => void;
  }
}

export function readDisplaySize(setting: DisplaySetting): DisplaySize {
  const size = document.documentElement.getAttribute(`data-${setting}`);
  return size === "large" || size === "xlarge" ? size : "normal";
}

export function applyDisplaySize(setting: DisplaySetting, size: DisplaySize) {
  const root = document.documentElement;
  if (size === "normal") root.removeAttribute(`data-${setting}`);
  else root.setAttribute(`data-${setting}`, size);

  try {
    localStorage.setItem(setting, size);
  } catch {
    // Blocked storage: the size still applies until the next navigation.
  }
}

/**
 * Inlined in <head>, so saved settings apply before the first paint. The
 * client router swaps <html> attributes on every navigation, so it re-applies
 * after each swap, and follows the system theme while "system" is chosen.
 * The "theme" key is the one next-themes used, so saved choices carry over.
 */
export const DISPLAY_SETTINGS_SCRIPT = `(function () {
  var mediaQuery = matchMedia("(prefers-color-scheme: dark)");

  function applyDisplay() {
    var root = document.documentElement;

    try {
      var theme = localStorage.getItem("theme") || "system";
      var isDark = theme === "dark" || (theme === "system" && mediaQuery.matches);

      root.classList.toggle("dark", isDark);
      root.style.colorScheme = isDark ? "dark" : "light";

      document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
        meta.content = isDark ? "#0a0a0a" : "#ffffff";
      });

      ["text-size", "arabic-size"].forEach(function (setting) {
        var value = localStorage.getItem(setting);
        var attribute = "data-" + setting;

        if (value === "large" || value === "xlarge") {
          root.setAttribute(attribute, value);
        } else {
          root.removeAttribute(attribute);
        }
      });
    } catch (error) {
      // Keep the current display when browser storage is unavailable.
    }
  }

  function syncDisplayBeforeSwap(event) {
    var currentRoot = document.documentElement;
    var nextRoot = event.newDocument.documentElement;

    nextRoot.classList.toggle("dark", currentRoot.classList.contains("dark"));
    nextRoot.style.colorScheme = currentRoot.style.colorScheme;

    ["data-text-size", "data-arabic-size"].forEach(function (attribute) {
      if (currentRoot.hasAttribute(attribute)) {
        nextRoot.setAttribute(attribute, currentRoot.getAttribute(attribute));
      } else {
        nextRoot.removeAttribute(attribute);
      }
    });
  }

  applyDisplay();

  if (!window.__applyDisplay) {
    window.__applyDisplay = applyDisplay;
    document.addEventListener("astro:before-swap", syncDisplayBeforeSwap);
    document.addEventListener("astro:after-swap", applyDisplay);
    mediaQuery.addEventListener("change", applyDisplay);
  }
})();`;
