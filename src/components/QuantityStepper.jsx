import { Minus, Plus } from "lucide-react";

const MAX = 9;

/**
 * Used on the product cards and on the review lines. Both write to the same
 * quantity map, which is why the two stay in sync without any syncing code.
 */
export default function QuantityStepper({ value, onChange, disabled = false, label, tone = "card" }) {
  return (
    <div className={`qty qty--${tone}`}>
      <button
        type="button"
        className="qty__btn"
        disabled={disabled || value <= 0}
        aria-label={`Remove one ${label}`}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={tone === "line" ? 12 : 13} strokeWidth={2.6} />
      </button>

      <span className="qty__val" aria-live="polite">
        {value}
      </span>

      <button
        type="button"
        className="qty__btn"
        disabled={disabled || value >= MAX}
        aria-label={`Add one ${label}`}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={tone === "line" ? 12 : 13} strokeWidth={2.6} />
      </button>
    </div>
  );
}
