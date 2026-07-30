import { ChevronDown, ChevronUp } from "lucide-react";
import ProductCard from "./ProductCard";
import StepIcon from "./StepIcon";
import { STEPS, defaultVariant, lineKey } from "../lib/catalog";
import { countSelected } from "../lib/pricing";

export default function AccordionStep({
  step,
  isOpen,
  onToggle,
  onNext,
  quantities,
  activeVariants,
  onQuantity,
  onVariant,
}) {
  const selected = countSelected(step, quantities);
  const panelId = `step-panel-${step.id}`;

  return (
    <section className={`step${isOpen ? " is-open" : ""}`}>
      <p className="step__eyebrow">
        Step {step.index} of {STEPS.length}
      </p>

      <button
        type="button"
        className="step__head"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="step__icon">
          <StepIcon name={step.icon} />
        </span>
        <span className="step__title">{step.title}</span>
        <span className="step__state">
          <span className="step__count">{selected} selected</span>
          {isOpen ? <ChevronUp size={16} strokeWidth={2.4} /> : <ChevronDown size={16} strokeWidth={2.4} />}
        </span>
      </button>

      {isOpen ? (
        <div className="step__panel" id={panelId}>
          <div className="grid">
            {step.products.map((product) => {
              console.log("product", product);
              const variantId = product.variants
                ? activeVariants[product.id] || defaultVariant(product)
                : null;

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={quantities[lineKey(product.id, variantId)] || 0}
                  activeVariantId={variantId}
                  onVariant={(id) => onVariant(product.id, id)}
                  onQuantity={(next) => onQuantity(product.id, variantId, next)}
                />
              );
            })}
          </div>

          {step.nextLabel ? (
            <div className="step__next">
              <button type="button" className="next" onClick={onNext}>
                {step.nextLabel}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
