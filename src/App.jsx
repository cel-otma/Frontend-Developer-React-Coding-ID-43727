import { useEffect, useState } from "react";
import AccordionStep from "./components/AccordionStep";
import ReviewPanel from "./components/ReviewPanel";
import CheckoutCMI from "./components/CheckoutCMI";
import { useBundle } from "./hooks/useBundle";
import { STEPS, money } from "./lib/catalog";

export default function App() {
  const bundle = useBundle();
  const [toast, setToast] = useState(null);
  const [view, setView] = useState("builder");

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSave = () => {
    bundle.save();
    setToast("System saved. It'll be here when you come back.");
  };

  const handleCheckout = () => {
    setView("payment");
  };

  const handlePaymentSuccess = () => {
    bundle.checkout();
    setView("builder");
    setToast(`Order placed — ${money(bundle.totals.price)} today.`);
  };

  if (view === "payment") {
    return (
      <div className="wz">
        <CheckoutCMI
          totals={bundle.totals}
          onBack={() => setView("builder")}
          onSuccess={handlePaymentSuccess}
        />
      </div>
    );
  }

  return (
    <div className="wz">
      <main className="shell">
        <h1 className="hero">Let&apos;s get started!</h1>

        <div className="cols">
          <div className="builder">
            {STEPS.map((step) => (
              <AccordionStep
                key={step.id}
                step={step}
                isOpen={bundle.openStepId === step.id}
                onToggle={() => bundle.toggleStep(step.id)}
                onNext={() => bundle.openNextStep(step.id)}
                quantities={bundle.quantities}
                activeVariants={bundle.activeVariants}
                onQuantity={bundle.setQuantity}
                onVariant={bundle.setActiveVariant}
              />
            ))}
          </div>

          <div className="aside">
            <ReviewPanel
              lines={bundle.lines}
              totals={bundle.totals}
              onQuantity={bundle.setQuantity}
              onSave={handleSave}
              onCheckout={handleCheckout}
              saved={bundle.saved}
              checkedOut={bundle.checkedOut}
            />
          </div>
        </div>
      </main>

      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
