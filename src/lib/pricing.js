import { findProduct, parseKey } from "./catalog";

/**
 * Turns the flat quantity map into the review-panel lines.
 * Every product+variant with a count above zero becomes its own line, which is
 * why switching a card from Red to Blue does not remove Red from the summary.
 */
export function buildLines(quantities) {
  return Object.entries(quantities)
    .filter(([, qty]) => qty > 0)
    .map(([k, qty]) => {
      const { productId, variantId } = parseKey(k);
      const product = findProduct(productId);
      if (!product) return null;

      const variant = variantId ? product.variants?.find((v) => v.id === variantId) : null;

      return {
        key: k,
        productId,
        variantId: variant ? variant.id : null,
        variantLabel: variant && product.variants.length > 1 ? variant.label : null,
        name: product.name,
        art: variant?.art || product.art,
        category: product.category,
        categoryLabel: product.categoryLabel,
        price: product.price,
        compareAt: product.compareAt,
        monthly: product.monthly,
        freeLabel: product.freeLabel,
        locked: product.locked,
        qty,
      };
    })
    .filter(Boolean);
}

/**
 * Total = sum of price x quantity. compareAt falls back to price when a product
 * has no discount. Shipping is a display row and stays out of both figures.
 */
export function computeTotals(lines) {
  let price = 0;
  let compareAt = 0;

  for (const line of lines) {
    price += line.price * line.qty;
    compareAt += (line.compareAt ?? line.price) * line.qty;
  }

  return { price, compareAt, savings: compareAt - price };
}

/** Number of distinct products chosen in a step, whatever their colours. */
export function countSelected(step, quantities) {
  return step.products.filter((p) =>
    p.variants
      ? p.variants.some((v) => (quantities[`${p.id}::${v.id}`] || 0) > 0)
      : (quantities[`${p.id}::_`] || 0) > 0
  ).length;
}
