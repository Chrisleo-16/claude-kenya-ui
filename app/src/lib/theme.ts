/**
 * Theme: Claude-style dark is the default. Light mode is opt-in through the theme toggle and the
 * choice is stored in localStorage under "cck-theme". The prepaint script runs in <head> before
 * the first paint, so light mode never flashes first (and dark never flashes for light users).
 *
 * The toggle plays a short sunrise (to light) or sunset (to dark) over the page, then reveals the
 * site in its ordinary Claude colours. The scene is an overlay so the sun and sky stay visible;
 * the class swap happens underneath it mid-way. Reduced motion skips the scene and swaps at once.
 */
export const THEME_KEY = "cck-theme";
export type Theme = "dark" | "light";
export type ThemeOrigin = { x: number; y: number };

export const THEME_PREPAINT_SCRIPT = `(function(){var d=document.documentElement;var t="dark";try{if(localStorage.getItem("${THEME_KEY}")==="light")t="light";}catch(e){}d.classList.remove(t==="dark"?"light":"dark");d.classList.add(t);d.style.colorScheme=t;})();`;

const SCENE_MS = 900;
const SWAP_MS = 380;

export function currentTheme(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

export function applyTheme(t: Theme) {
  const d = document.documentElement;
  d.classList.remove(t === "dark" ? "light" : "dark");
  d.classList.add(t);
  d.style.colorScheme = t;
  try { localStorage.setItem(THEME_KEY, t); } catch { /* private mode: the choice lasts this visit */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#262624" : "#a84e2d");
  window.dispatchEvent(new CustomEvent("cck:theme", { detail: t }));
}

let swapTimer: number | undefined;
let clearTimer: number | undefined;

function cancelScene() {
  if (swapTimer !== undefined) window.clearTimeout(swapTimer);
  if (clearTimer !== undefined) window.clearTimeout(clearTimer);
  swapTimer = clearTimer = undefined;
  document.getElementById("cck-theme-scene")?.remove();
}

function playThemeScene(t: Theme, origin: ThemeOrigin, onSwap: () => void) {
  cancelScene();
  const x = origin.x;
  const y = origin.y;
  const r = Math.ceil(Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) * 1.2);
  const root = document.createElement("div");
  root.id = "cck-theme-scene";
  root.className = "cck-theme-scene";
  root.dataset.to = t;
  root.setAttribute("aria-hidden", "true");
  root.style.setProperty("--theme-ox", `${x}px`);
  root.style.setProperty("--theme-oy", `${y}px`);
  root.style.setProperty("--theme-r", `${r}px`);

  const sky = document.createElement("div");
  sky.className = "cck-theme-sky";
  const glow = document.createElement("div");
  glow.className = "cck-theme-glow";
  const sun = document.createElement("div");
  sun.className = "cck-theme-sun";
  root.append(sky, glow, sun);
  document.documentElement.append(root);
  root.getBoundingClientRect();
  root.classList.add("is-on");

  swapTimer = window.setTimeout(onSwap, SWAP_MS);
  clearTimer = window.setTimeout(cancelScene, SCENE_MS + 80);
}

/** Apply a theme. Pass the toggle's centre so the sky can grow from the click. */
export function setTheme(t: Theme, origin?: ThemeOrigin) {
  if (currentTheme() === t) return;
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !origin) {
    cancelScene();
    applyTheme(t);
    return;
  }
  playThemeScene(t, origin, () => applyTheme(t));
}
