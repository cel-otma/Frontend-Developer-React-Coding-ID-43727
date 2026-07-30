import ProductArt from "./ProductArt";
import QuantityStepper from "./QuantityStepper";
import { CardPrice } from "./Price";

export default function ProductCard({ product, quantity, activeVariantId, onQuantity, onVariant }) {
  const isSelected = quantity > 0;
  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
  console.log("activeVariant", activeVariant);

  return (
    <article className={`card${isSelected ? " is-selected" : ""}`}>
      {product.badge ? <span className="card__badge">{product.badge}</span> : null}

      <div className="card__media">
        <ProductArt art={activeVariant?.art || product.art} size={82} />
      </div>

      <div className="card__body">
        <h4 className="card__title">{product.name}</h4>

        <p className="card__desc">
          {product.description}{" "}
          <button type="button" className="learn">
            Learn More
          </button>
        </p>

        {product.variants ? (
          <div className="chips" role="radiogroup" aria-label={`${product.name} colour`}>
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={activeVariantId === variant.id}
                className={`chip${activeVariantId === variant.id ? " is-active" : ""}`}
                onClick={() => onVariant(variant.id)}
              >
                <ProductArt art={variant.art} size={16} />
                {variant.label}
              </button>
            ))}
          </div>
        ) : null}

        <div className="card__foot">
          <QuantityStepper
            value={quantity}
            onChange={onQuantity}
            disabled={product.locked}
            label={product.name}
          />
          <CardPrice
            compareAt={product.compareAt}
            price={product.price}
            monthly={product.monthly}
            freeLabel={product.freeLabel}
          />
        </div>
      </div>
    </article>
  );
}
