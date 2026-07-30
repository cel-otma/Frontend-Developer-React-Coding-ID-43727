import { money } from "../lib/catalog";

/** Card pricing: compare-at struck through in red, active price in ink. */
export function CardPrice({ compareAt, price, monthly, freeLabel }) {
  return (
    <p className="cprice">
      {compareAt ? <span className="cprice__was">{money(compareAt)}</span> : null}
      <span className="cprice__now">
        {freeLabel || money(price)}
        {monthly && !freeLabel ? <span className="cprice__per">/mo</span> : null}
      </span>
    </p>
  );
}

/** Review-line pricing: compare-at stacked above the active price in purple. */
export function LinePrice({ compareAt, price, monthly, freeLabel }) {
  const suffix = monthly ? "/mo" : "";
  return (
    <p className="lprice">
      {compareAt ? (
        <span className="lprice__was">
          {money(compareAt)}
          {suffix}
        </span>
      ) : null}
      <span className={`lprice__now${freeLabel ? " is-free" : ""}`}>
        {freeLabel ? freeLabel : `${money(price)}${suffix}`}
      </span>
    </p>
  );
}
