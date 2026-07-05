import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Package, Truck, Mail } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useOrders } from "@/lib/orders-store";
import { formatXOF, formatDate } from "@/lib/format";

const PAYMENT_LABELS: Record<string, string> = {
  card: "Carte bancaire",
  mobile_money: "Mobile Money",
  cash_on_delivery: "Paiement à la livraison",
};

export const Route = createFileRoute("/commande/$id/confirmation")({
  head: () => ({
    meta: [
      { title: "Commande confirmée — Hamza_Business" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { id } = Route.useParams();
  const order = useOrders((s) => s.orders.find((o) => o.id === id));

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">Commande introuvable</h1>
          <Link
            to="/mon-compte"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
          >
            Voir mes commandes
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-gradient-to-b from-accent/30 to-background">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15">
              <CheckCircle2 className="h-9 w-9 text-success" />
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Merci pour votre commande !
            </h1>
            <p className="mt-2 text-muted-foreground">
              Référence <span className="font-semibold text-foreground">{order.reference}</span> · {formatDate(order.createdAt)}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Mail className="h-3.5 w-3.5" /> Une confirmation a été envoyée à {order.customerEmail}
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Adresse de livraison
                </h2>
                <p className="mt-2 text-sm font-semibold">{order.shippingAddress.fullName}</p>
                <p className="text-sm text-muted-foreground">
                  {order.shippingAddress.street}<br />
                  {order.shippingAddress.postalCode} {order.shippingAddress.city}<br />
                  {order.shippingAddress.country === "SN" ? "Sénégal" : "Maroc"}<br />
                  {order.shippingAddress.phone}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Paiement
                </h2>
                <p className="mt-2 text-sm font-semibold">{PAYMENT_LABELS[order.paymentMethod]}</p>
                <p className="text-sm text-muted-foreground">Statut : à confirmer</p>
              </div>
            </div>

            <ul className="mt-8 divide-y divide-border border-t border-border">
              {order.items.map((item) => (
                <li key={item.productId} className="flex gap-3 py-3 text-sm">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                    {item.productImage && (
                      <img src={item.productImage} alt="" className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-2">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">
                        Quantité : {item.quantity} · {formatXOF(item.unitPrice)}
                      </p>
                    </div>
                    <p className="font-semibold">{formatXOF(item.subtotal)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Sous-total</dt><dd>{formatXOF(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Livraison</dt><dd>{order.shippingFee === 0 ? "Offerte" : formatXOF(order.shippingFee)}</dd></div>
              <div className="mt-2 flex items-end justify-between border-t border-border pt-3">
                <dt className="font-display text-base font-bold">Total</dt>
                <dd className="font-display text-2xl font-bold text-primary">{formatXOF(order.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <Package className="h-5 w-5 text-primary" />
              <p className="mt-2 text-sm font-semibold">Préparation en cours</p>
              <p className="text-xs text-muted-foreground">Votre commande sera préparée sous 24h.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <Truck className="h-5 w-5 text-primary" />
              <p className="mt-2 text-sm font-semibold">Livraison sous 2-5 jours</p>
              <p className="text-xs text-muted-foreground">Vous serez prévenu par SMS dès l'expédition.</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/mon-compte"
              className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
            >
              Voir mes commandes
            </Link>
            <Link
              to="/catalogue"
              className="inline-flex h-11 items-center rounded-full border border-input bg-card px-6 text-sm font-semibold hover:border-primary"
            >
              Continuer mes achats
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}