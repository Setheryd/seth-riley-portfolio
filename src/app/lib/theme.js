export const LOOKS = ["clean", "cinematic", "console"];

export function normalizeLook(value) {
  return LOOKS.includes(value) ? value : "clean";
}

export function readStoredLook() {
  if (typeof window === "undefined") return "clean";
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("theme");
  if (LOOKS.includes(fromUrl)) return fromUrl;
  try {
    const stored = window.localStorage.getItem("seth-look");
    if (LOOKS.includes(stored)) return stored;
  } catch {
    /* private mode */
  }
  return "clean";
}

export function persistLook(look) {
  const next = normalizeLook(look);
  try {
    window.localStorage.setItem("seth-look", next);
  } catch {
    /* private mode */
  }
  const url = new URL(window.location.href);
  url.searchParams.set("theme", next);
  window.history.replaceState({}, "", url);
  document.documentElement.dataset.look = next;
  return next;
}
