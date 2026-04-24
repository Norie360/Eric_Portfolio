export const CALENDLY_OPEN_EVENT = "calendly:open";

export function openCalendly(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CALENDLY_OPEN_EVENT));
}
