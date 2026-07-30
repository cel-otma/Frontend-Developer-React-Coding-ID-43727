import catalog from "../data/catalog.json";

export const CATALOG = catalog;
export const STEPS = catalog.steps;
export const CATEGORY_ORDER = ["Cameras", "Sensors", "Accessories", "Plan"];

/** A selection is identified by product + variant, so each colour has its own count. */
export const lineKey = (productId, variantId) => `${productId}::${variantId || "_"}`;
export const parseKey = (k) => {
  const [productId, variantId] = k.split("::");
  return { productId, variantId: variantId === "_" ? null : variantId };
};

export const money = (n) => `$${Number(n).toFixed(2)}`;

const FLAT = STEPS.flatMap((step) =>
  step.products.map((p) => ({
    ...p,
    stepId: step.id,
    category: step.category,
    categoryLabel: step.categoryLabel || step.category,
  }))
);

export const findProduct = (id) => FLAT.find((p) => p.id === id);
export const findStepOfProduct = (id) => STEPS.find((s) => s.products.some((p) => p.id === id));

/** Default active variant for a product: the first colour, or none. */
export const defaultVariant = (product) => (product.variants ? product.variants[0].id : null);
