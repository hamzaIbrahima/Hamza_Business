import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { CreditCard, Smartphone, Truck, ShieldCheck, Loader2, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useCart, selectCartSubtotal } from "@/lib/cart-store";
import { useAuth } from "@/lib/auth-store";
import { createOrder } from "@/lib/api/orders";
import { formatXOF } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Address, Country, PaymentMethod } from "@/lib/types";

const SHIPPING_FEES: Record<Country, number> = { SN: 2500, MA: 1500 };
const FREE_SHIPPING_THRESHOLD = 50000;

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Commande — Hamza_Business" },
      { name: "description", content: "Finalisez votre commande Hamza_Business." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const lines = useCart((s) => s.lines);
  const subtotal = useCart(selectCartSubtotal);
  const clearCart = useCart((s) => s.clear);
  const user = useAuth((s) => s.currentUser);
  const navigate = useNavigate();

  const [address, setAddress] = useState<Address>({
    fullName: user?.fullName ?? "",
    phone: user?.phone ?? "",
    country: user?.country ?? "SN",
    city: "",
    street: "",
    postalCode: "",
    notes: "",
  });
  const [email, setEmail] = useState(user?.email ?? "");
  const [payment, setPayment] = useState<PaymentMethod>("cash_on_delivery");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (lines.length === 0 && !submitting) {
      navigate({ to: "/panier" });
    }
  }, [lines.length, navigate, submitting]);

  const shipping = useMemo(() => {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
    return SHIPPING_FEES[address.country];
  }, [subtotal, address.country]);
  const total = subtotal + shipping;

  const set = <K extends keyof Address>(k: K, v: Address[K]) =>
    setAddress((a) => ({ ...a, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const order = await createOrder({
        customerEmail: email,
        customerName: address.fullName,
        paymentMethod: payment,
        shippingAddress: address,
        items: lines.map((l) => ({
          productId: l.productId,
          quantity: l.quantity,
        })),
      });

      clearCart();
      navigate({ to: "/commande/$id/confirmation", params: { id: order.id } });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de la création de votre commande.",
      );
      setSubmitting(false);
    }
  };

  if (lines.length === 0) return null;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to="/panier"
            className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Retour au panier
          </Link>
          <h1 className="font-display text-4xl font-bold">Finaliser ma commande</h1>

          {errorMessage && (
            <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {errorMessage}
            </div>
          )}

          <form
            onSubmit={onSubmit}
            className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]"
          >
            <div className="space-y-8">
              {/* Contact */}
              <section className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold">Vos coordonnées</h2>
                  {!user && (
                    <Link to="/connexion" className="text-xs font-semibold text-primary hover:underline">
                      Se connecter
                    </Link>
                  )}
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Email" type="email" value={email} onChange={setEmail} required />
                  <Field label="Téléphone" value={address.phone} onChange={(v) => set("phone", v)} required placeholder="+221 ..." />
                </div>
              </section>

              {/* Shipping */}
              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-display text-lg font-bold">Adresse de livraison</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Nom complet" value={address.fullName} onChange={(v) => set("fullName", v)} required />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Pays
                    </span>
                    <select
                      value={address.country}
                      onChange={(e) => set("country", e.target.value as Country)}
                      className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                    >
                      <option value="SN">Sénégal</option>
                      <option value="MA">Maroc</option>
                    </select>
                  </label>
                  <Field label="Ville" value={address.city} onChange={(v) => set("city", v)} required />
                  <Field label="Code postal" value={address.postalCode ?? ""} onChange={(v) => set("postalCode", v)} />
                  <div className="sm:col-span-2">
                    <Field label="Adresse" value={address.street} onChange={(v) => set("street", v)} required placeholder="Rue, immeuble, étage…" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Instructions de livraison (optionnel)
                      </span>
                      <textarea
                        value={address.notes ?? ""}
                        onChange={(e) => set("notes", e.target.value)}
                        rows={3}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                      />
                    </label>
                  </div>
                </div>
              </section>

              {/* Payment */}
              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-display text-lg font-bold">Mode de paiement</h2>
                <div className="mt-4 space-y-3">
                  <PaymentOption
                    selected={payment === "card"}
                    onSelect={() => setPayment("card")}
                    icon={<CreditCard className="h-5 w-5" />}
                    title="Carte bancaire (Stripe)"
                    description="Paiement sécurisé par Stripe. Redirection après validation."
                  />
                  <PaymentOption
                    selected={payment === "mobile_money"}
                    onSelect={() => setPayment("mobile_money")}
                    icon={<Smartphone className="h-5 w-5" />}
                    title="Mobile Money"
                    description="Orange Money, Wave — vous recevrez un lien de paiement."
                  />
                  <PaymentOption
                    selected={payment === "cash_on_delivery"}
                    onSelect={() => setPayment("cash_on_delivery")}
                    icon={<Truck className="h-5 w-5" />}
                    title="Paiement à la livraison"
                    description="Réglez en espèces au moment de la livraison."
                  />
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Paiement carte / mobile money à intégrer ultérieurement (Stripe, Wave).
                </p>
              </section>
            </div>

            {/* Summary */}
            <aside>
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <h2 className="font-display text-lg font-bold">Votre commande</h2>
                <ul className="mt-4 space-y-3">
                  {lines.map((l) => (
                    <li key={l.productId} className="flex gap-3 text-sm">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                        {l.image && <img src={l.image} alt="" className="h-full w-full object-cover" />}
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                          {l.quantity}
                        </span>
                      </div>
                      <div className="flex flex-1 items-start justify-between gap-2">
                        <span className="line-clamp-2 text-foreground">{l.name}</span>
                        <span className="font-semibold">{formatXOF(l.unitPrice * l.quantity)}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Sous-total</dt>
                    <dd className="font-semibold">{formatXOF(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Livraison ({address.country === "SN" ? "Sénégal" : "Maroc"})</dt>
                    <dd className="font-semibold">
                      {shipping === 0 ? <span className="text-success">Offerte</span> : formatXOF(shipping)}
                    </dd>
                  </div>
                  <div className="my-3 h-px bg-border" />
                  <div className="flex items-end justify-between">
                    <dt className="font-display text-base font-bold">Total</dt>
                    <dd className="font-display text-2xl font-bold text-primary">{formatXOF(total)}</dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary-glow disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Confirmer la commande
                </button>
              </div>
            </aside>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({
  label, value, onChange, type = "text", placeholder, required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </label>
  );
}

function PaymentOption({
  selected, onSelect, icon, title, description,
}: {
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-4 rounded-xl border p-4 text-left transition",
        selected
          ? "border-primary bg-primary/5 ring-2 ring-ring/30"
          : "border-border hover:border-primary/40",
      )}
    >
      <span className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
        selected ? "bg-primary text-primary-foreground" : "bg-accent text-primary",
      )}>
        {icon}
      </span>
      <span className="flex-1">
        <span className="block font-semibold text-foreground">{title}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span>
      </span>
      <span className={cn(
        "mt-1 h-4 w-4 shrink-0 rounded-full border-2",
        selected ? "border-primary bg-primary" : "border-border",
      )} />
    </button>
  );
}