const STORAGE_KEY = "bundle-builder:v1";

/**
 * Only the shopper's choices are stored — never the catalog itself.
 * That way a price or copy change ships to returning shoppers instead of
 * being frozen inside their saved bundle.
 */
export function loadSavedSystem() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.quantities !== "object") return null;
    return { quantities: parsed.quantities, activeVariants: parsed.activeVariants || {} };
  } catch {
    return null; // private mode, quota, corrupted value — fall back to the seed
  }
}

export function saveSystem({ quantities, activeVariants }) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ quantities, activeVariants, savedAt: Date.now() })
    );
    return true;
  } catch {
    return false;
  }
}

export function clearSavedSystem() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* nothing to clear */
  }
}
