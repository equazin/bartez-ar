export const CONSENT_KEY = "bartez-cookie-consent-v1";
export const CONSENT_EVENT = "bartez:consent";
export type ConsentChoice = "accept" | "reject";

export function getConsentSnapshot(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(CONSENT_KEY);
  return value === "accept" || value === "reject" ? value : null;
}

/**
 * La medición arranca activa: se mide salvo que la persona haya tocado "Rechazar" (el aviso lo dice y lo permite
 * en cualquier página pública). Quien ya rechazó sigue sin medirse.
 */
export function measurementAllowed(): boolean {
  return typeof window !== "undefined" && getConsentSnapshot() !== "reject";
}

export function subscribeConsent(onStoreChange: () => void): () => void {
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function saveConsent(value: ConsentChoice): void {
  window.localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: value }));
}
