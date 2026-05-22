export type UiStyle = "studio" | "industrial" | "aurora";

export const UI_STYLE_STORAGE_KEY = "headers-ui";

export const UI_STYLES: { id: UiStyle; label: string; hint: string }[] = [
  { id: "studio", label: "Studio", hint: "Clean corporate" },
  { id: "industrial", label: "Industrial", hint: "Sharp technical" },
  { id: "aurora", label: "Aurora", hint: "Soft premium" },
];

export function isUiStyle(value: string): value is UiStyle {
  return value === "studio" || value === "industrial" || value === "aurora";
}

export function getStoredUiStyle(): UiStyle | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(UI_STYLE_STORAGE_KEY);
  return stored && isUiStyle(stored) ? stored : null;
}

export function applyUiStyle(style: UiStyle) {
  document.documentElement.setAttribute("data-ui", style);
  localStorage.setItem(UI_STYLE_STORAGE_KEY, style);
}
