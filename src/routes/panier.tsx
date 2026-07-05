import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useCart, selectCartSubtotal } from "@/lib/cart-store";
import { formatXOF } from "@/lib/format";
 
const SHIPPING_FEE = 2500;
const FREE_SHIPPING_THRESHOLD = 50000;
 
export const Route = createFileRoute("/panier")({
  head: () => ({
    meta: [
      { title: "Mon panier — Hamza_Business" },
      { name: "description", content: "Votre panier de produits marocains chez Hamza_Business." },
    ],
  }),
  component: CartPage,
});
 
function CartPage() {
  const lines = useCart((s) => s.lines);
  const setQuantity = useCart((s) => s.setQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const clear = useCart((s) => s.clear);
  const subtotal = useCart(selectCartSubtotal);
 
  const freeShip = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = lines.length === 0 ? 0 : freeShip ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
 
  if (lines.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent">
            <ShoppingBag className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold sm:text-3xl">Votre panier est vide</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Découvrez notre sélection de produits authentiques du Maroc.
          </p>
          <Link
            to="/catalogue"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
          >
            Parcourir le catalogue <ArrowRight className="h-4 w-4" />
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }
 
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <nav className="mb-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">Accueil</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Panier</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h1 className="font-display text-2xl font-bold sm:text-3xl">Mon panier</h1>
            <button
              type="button"
              onClick={clear}
              className="text-xs font-medium text-muted-foreground hover:text-destructive"
            >
              Vider le panier
            </button>
          </div>
 
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_340px]">
            {/* Lines */}
            <ul className="space-y-2">
              {lines.map((line) => (
                <li
                  key={line.productId}
                  className="flex gap-3 rounded-xl border border-border bg-card p-3 shadow-sm"
                >
                  <Link
                    to="/produit/$slug"
                    params={{ slug: line.slug }}
                    className="block h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-20 sm:w-20"
                  >
                    {line.image && (
                      <img
                        src={line.image}
                        alt={line.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>
 
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          to="/produit/$slug"
                          params={{ slug: line.slug }}
                          className="font-display text-sm font-semibold hover:text-primary"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {formatXOF(line.unitPrice)} / unité
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.productId)}
                        className="rounded-full p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        aria-label={`Retirer ${line.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
 
                    <div className="mt-auto flex items-end justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-input bg-background">
                        <button
                          type="button"
                          onClick={() => setQuantity(line.productId, line.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-primary"
                          aria-label="Diminuer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.productId, line.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-primary"
                          aria-label="Augmenter"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="font-display text-base font-bold text-primary">
                        {formatXOF(line.unitPrice * line.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
 
            {/* Summary */}
            <aside className="space-y-3">
              <div className="sticky top-24 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <h2 className="font-display text-base font-bold">Récapitulatif</h2>
 
                {!freeShip && (
                  <div className="mt-3 rounded-lg bg-accent/60 p-3 text-xs">
                    <p className="text-foreground/80">
                      Plus que <span className="font-semibold text-primary">
                        {formatXOF(remainingForFree)}
                      </span> pour bénéficier de la <span className="font-semibold">livraison offerte</span>.
                    </p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{
                          width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
 
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Sous-total</dt>
                    <dd className="font-semibold">{formatXOF(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Livraison</dt>
                    <dd className="font-semibold">
                      {shipping === 0 ? (
                        <span className="text-success">Offerte</span>
                      ) : (
                        formatXOF(shipping)
                      )}
                    </dd>
                  </div>
                  <div className="my-2 h-px bg-border" />
                  <div className="flex items-end justify-between">
                    <dt className="font-display text-sm font-bold">Total</dt>
                    <dd className="font-display text-xl font-bold text-primary">
                      {formatXOF(total)}
                    </dd>
                  </div>
                </dl>
 
                <Link
                  to="/checkout"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
                >
                  Passer à la commande <ArrowRight className="h-4 w-4" />
                </Link>
 
                <ul className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Truck className="h-3.5 w-3.5 text-primary" />
                    Livraison Sénégal & Maroc
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    Paiement carte, Mobile Money ou à la livraison
                  </li>
                </ul>
              </div>
 
              <Link
                to="/catalogue"
                className="inline-flex w-full items-center justify-center text-xs font-medium text-muted-foreground hover:text-primary"
              >
                ← Continuer mes achats
              </Link>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}