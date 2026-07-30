import GuaranteeSeal from "./GuaranteeSeal";
import ProductArt from "./ProductArt";
import QuantityStepper from "./QuantityStepper";
import { LinePrice } from "./Price";
import { CATALOG, CATEGORY_ORDER, money } from "../lib/catalog";

import camV4Img from "../assets/review/cam-v4.png";
import camPanV3Img from "../assets/review/cam-pan-v3.png";
import motionSensorImg from "../assets/review/motion-sensor.png";
import senseHubImg from "../assets/review/sense-hub.png";
import microsdImg from "../assets/review/microsd.png";
import planIconImg from "../assets/review/plan-icon.svg";
import deliveryIconImg from "../assets/review/delivery-icon.svg";

/** Real product photography for the lines this design covers; other products fall back to ProductArt. */
const PRODUCT_IMAGES = {
  "cam-v4": { src: camV4Img, fit: "cover" },
  "cam-pan-v3": { src: camPanV3Img, fit: "cover" },
  "motion-sensor": { src: motionSensorImg, fit: "contain" },
  "sense-hub": { src: senseHubImg, fit: "contain" },
  microsd: { src: microsdImg, fit: "cover" },
};

/** "Cam Unlimited" -> "Cam " + "Unlimited", so the plan tier can carry the accent colour. */
function splitPlanName(name) {
  const idx = name.lastIndexOf(" ");
  return idx === -1 ? { prefix: name, suffix: "" } : { prefix: name.slice(0, idx + 1), suffix: name.slice(idx + 1) };
}

function groupLines(lines) {
  return CATEGORY_ORDER.map((category) => {
    const items = lines.filter((line) => line.category === category);
    return { key: category, label: items[0]?.categoryLabel || category, items };
  }).filter((group) => group.items.length > 0);
}

export default function ReviewPanel({ lines, totals, onQuantity, onSave, onCheckout, saved, checkedOut }) {
  const groups = groupLines(lines);
  const { shipping, financeMonths } = CATALOG;

  return (
    <aside className="review">
      <h2 className="review__title">Your security system</h2>
      <p className="review__sub">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      <div className="review__body">
        <div className="review__items">
          {groups.length === 0 ? (
            <p className="empty">Nothing in your system yet. Start with a camera on the left.</p>
          ) : (
            groups.map((group) => (
              <div className="group" key={group.key}>
                <h3 className="group__title">{group.label}</h3>

                {group.items.map((line) => {
                  const isPlan = line.category === "Plan";
                  const image = PRODUCT_IMAGES[line.productId];
                  const planName = isPlan ? splitPlanName(line.name) : null;

                  return (
                    <div className={`line${isPlan ? " line--plan" : ""}`} key={line.key}>
                      {isPlan ? (
                        <span className="line__icon">
                          <img src={planIconImg} alt="" width={26} height={31} />
                        </span>
                      ) : (
                        <span className={`line__thumb${image?.fit === "contain" ? " line__thumb--pad" : ""}`}>
                          {image ? <img src={image.src} alt="" /> : <ProductArt art={line.art} size={30} />}
                        </span>
                      )}

                      <span className={`line__name${isPlan ? " line__name--plan" : ""}`}>
                        {isPlan ? (
                          <>
                            {planName.prefix}
                            <span className="line__name-accent">{planName.suffix}</span>
                          </>
                        ) : (
                          <>
                            {line.name}
                            {line.variantLabel ? <em className="line__variant">{line.variantLabel}</em> : null}
                          </>
                        )}
                      </span>

                      {line.monthly ? (
                        <span className="line__spacer" />
                      ) : (
                        <QuantityStepper
                          tone="line"
                          value={line.qty}
                          disabled={line.locked}
                          label={line.name}
                          onChange={(next) => onQuantity(line.productId, line.variantId, next)}
                        />
                      )}

                      <LinePrice
                        compareAt={line.compareAt ? line.compareAt * line.qty : null}
                        price={line.price * line.qty}
                        monthly={line.monthly}
                        freeLabel={line.freeLabel}
                      />
                    </div>
                  );
                })}
              </div>
            ))
          )}

          <div className="group">
            <div className="line">
              <span className="line__thumb line__thumb--pad">
                <img src={deliveryIconImg} alt="" />
              </span>
              <span className="line__name">{shipping.label}</span>
              <LinePrice
                compareAt={shipping.compareAt}
                price={shipping.price}
                freeLabel={shipping.freeLabel}
              />
            </div>
          </div>
        </div>

        <div className="review__checkout">
          <div className="guarantee">
            <GuaranteeSeal />
            <div className="guarantee__copy">
              <p className="guarantee__title">30-day hassle-free returns</p>
              <p className="guarantee__text">
                If you&apos;re not totally in love with the product, we will refund you 100%.
              </p>
            </div>
          </div>

          <div className="totals">
            <span className="finance">as low as {money(totals.price / financeMonths)}/mo</span>
            <p className="totals__row">
              {totals.compareAt > totals.price ? (
                <span className="totals__was">{money(totals.compareAt)}</span>
              ) : null}
              <span className="totals__now">{money(totals.price)}</span>
            </p>
          </div>

          {totals.savings > 0 ? (
            <p className="congrats">
              Congrats! You&apos;re saving {money(totals.savings)} on your security bundle!
            </p>
          ) : null}

          <button type="button" className="checkout" onClick={onCheckout}>
            {checkedOut ? "Order placed" : "Checkout"}
          </button>

          <button type="button" className="savelink" onClick={onSave}>
            {saved ? "System saved" : "Save my system for later"}
          </button>
        </div>
      </div>
    </aside>
  );
}
