import { useCallback, useMemo, useState } from "react";
import { CATALOG, STEPS, findStepOfProduct, lineKey } from "../lib/catalog";
import { buildLines, computeTotals } from "../lib/pricing";
import { loadSavedSystem, saveSystem } from "../lib/storage";

const MAX_QTY = 9;

export function useBundle() {
  // A saved system wins over the seed, so a returning shopper lands where they left off.
  const initial = () => loadSavedSystem() || CATALOG.seed;

  const [quantities, setQuantities] = useState(() => ({ ...initial().quantities }));
  const [activeVariants, setActiveVariants] = useState(() => ({ ...initial().activeVariants }));
  const [openStepId, setOpenStepId] = useState(STEPS[0].id);
  const [saved, setSaved] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  const setQuantity = useCallback((productId, variantId, next) => {
    const step = findStepOfProduct(productId);
    const qty = Math.min(MAX_QTY, Math.max(0, next));

    setQuantities((current) => {
      const updated = { ...current, [lineKey(productId, variantId)]: qty };

      // A monitoring plan is a single choice: picking one clears the others.
      if (step?.exclusive && qty > 0) {
        for (const p of step.products) {
          if (p.id !== productId) updated[lineKey(p.id, null)] = 0;
        }
      }
      return updated;
    });

    setSaved(false);
    setCheckedOut(false);
  }, []);

  const setActiveVariant = useCallback((productId, variantId) => {
    setActiveVariants((current) => ({ ...current, [productId]: variantId }));
  }, []);

  const toggleStep = useCallback((stepId) => {
    setOpenStepId((current) => (current === stepId ? null : stepId));
  }, []);

  const openNextStep = useCallback((stepId) => {
    const next = STEPS[STEPS.findIndex((s) => s.id === stepId) + 1];
    if (next) setOpenStepId(next.id);
  }, []);

  const lines = useMemo(() => buildLines(quantities), [quantities]);
  const totals = useMemo(() => computeTotals(lines), [lines]);

  const save = useCallback(() => {
    setSaved(saveSystem({ quantities, activeVariants }));
  }, [quantities, activeVariants]);

  const checkout = useCallback(() => setCheckedOut(true), []);

  return {
    quantities,
    activeVariants,
    openStepId,
    lines,
    totals,
    saved,
    checkedOut,
    setQuantity,
    setActiveVariant,
    toggleStep,
    openNextStep,
    save,
    checkout,
  };
}
