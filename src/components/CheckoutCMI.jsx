import { useState } from "react";
import { ArrowLeft, CheckCircle2, CreditCard, Lock, ShieldCheck } from "lucide-react";
import { money } from "../lib/catalog";

export default function CheckoutCMI({ totals, onBack, onSuccess }) {
  const [form, setForm] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState(false);

  const update = (field) => (e) => setForm((current) => ({ ...current, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setDone(true);
    }, 900);
  };

  if (done) {
    return (
      <div className="cmi">
        <div className="cmi__card cmi__card--success">
          <CheckCircle2 size={48} strokeWidth={1.6} color="#2563eb" />
          <h2 className="cmi__success-title">Paiement accepté</h2>
          <p className="cmi__success-text">
            Votre paiement de {money(totals.price)} a été traité avec succès par CMI.
          </p>
          <button type="button" className="cmi__cta" onClick={onSuccess}>
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cmi">
      <div className="cmi__card">
        <button type="button" className="cmi__back" onClick={onBack}>
          <ArrowLeft size={16} strokeWidth={2} />
          Retour
        </button>

        <div className="cmi__brand">
          <span className="cmi__brand-mark">CMI</span>
          <span className="cmi__brand-label">Paiement en ligne sécurisé</span>
        </div>

        <div className="cmi__amount">
          <span>Montant à payer</span>
          <strong>{money(totals.price)}</strong>
        </div>

        <form className="cmi__form" onSubmit={handleSubmit}>
          <label className="cmi__field">
            <span>Nom du titulaire</span>
            <input
              type="text"
              placeholder="Prénom Nom"
              autoComplete="cc-name"
              required
              value={form.name}
              onChange={update("name")}
            />
          </label>

          <label className="cmi__field">
            <span>Numéro de carte</span>
            <div className="cmi__card-input">
              <input
                type="text"
                inputMode="numeric"
                placeholder="0000 0000 0000 0000"
                autoComplete="cc-number"
                maxLength={19}
                required
                value={form.number}
                onChange={update("number")}
              />
              <CreditCard size={18} strokeWidth={1.7} color="#8a8f98" />
            </div>
          </label>

          <div className="cmi__row">
            <label className="cmi__field">
              <span>Expiration</span>
              <input
                type="text"
                placeholder="MM/AA"
                autoComplete="cc-exp"
                maxLength={5}
                required
                value={form.expiry}
                onChange={update("expiry")}
              />
            </label>

            <label className="cmi__field">
              <span>CVV</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="•••"
                autoComplete="cc-csc"
                maxLength={3}
                required
                value={form.cvv}
                onChange={update("cvv")}
              />
            </label>
          </div>

          <button type="submit" className="cmi__cta" disabled={paying}>
            {paying ? "Traitement en cours…" : `Payer ${money(totals.price)}`}
          </button>
        </form>

        <div className="cmi__trust">
          <span className="cmi__trust-item">
            <Lock size={13} strokeWidth={2} />
            Connexion chiffrée
          </span>
          <span className="cmi__trust-item">
            <ShieldCheck size={13} strokeWidth={2} />
            Certifié CMI
          </span>
        </div>
      </div>
    </div>
  );
}
