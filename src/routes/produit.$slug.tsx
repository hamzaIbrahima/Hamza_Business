import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ShoppingCart, Minus, Plus } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MOCK_PRODUCTS, CATEGORY_LABELS } from "@/lib/mock/products";
import { formatXOF } from "@/lib/format";
import { useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/produit/$slug")({
  head: ({ params }) => {
    const product = MOCK_PRODUCTS.find((p) => p.slug === params.slug);
    return {
      meta: [
        { title: product ? `${product.name} — Hamza_Business` : "Produit introuvable" },
        { name: "description", content: product?.shortDescription ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const product = MOCK_PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) throw new Error("Produit introuvable");
    return product;
  },
  component: ProductPage,
  errorComponent: () => (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 text-center">
        <div>
          <p className="text-lg font-semibold text-foreground">Produit introuvable.</p>
          <Link
            to="/catalogue"
            className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Retour au catalogue
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  ),
});

function ProductPage() {
  const product = Route.useLoaderData();
  const addItem = useCart((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Accueil</Link>
            <span>/</span>
            <Link to="/catalogue" className="hover:text-primary">Catalogue</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2">

            {/* Image */}
            <div className="overflow-hidden rounded-2xl bg-muted">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full max-h-[560px] w-full object-cover"
              />
            </div>

            {/* Infos */}
            <div className="flex flex-col">

              {/* Catégorie */}
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {CATEGORY_LABELS[product.category]}
              </p>

              {/* Nom */}
              <h1 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
                {product.name}
              </h1>

              {/* Origine */}
              <p className="mt-2 text-sm text-muted-foreground">
                Origine : <strong className="text-foreground">{product.origin}</strong>
              </p>

              {/* Prix */}
              <div className="mt-6 flex items-center gap-3">
                <p className="font-display text-3xl font-bold text-foreground">
                  {formatXOF(product.price)}
                </p>
                {product.compareAtPrice && (
                  <p className="text-base text-muted-foreground line-through">
                    {formatXOF(product.compareAtPrice)}
                  </p>
                )}
                {discount && (
                  <span className="rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-bold text-destructive">
                    {discount}%
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Prix par {product.unit}</p>

              {/* Stock */}
              <div className="mt-4 flex items-center gap-2">
                {product.stock > 0 ? (
                  <>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-emerald-600">En stock</span>
                  </>
                ) : (
                  <>
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
                    <span className="text-sm font-medium text-destructive">Rupture de stock</span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="mt-6 text-sm leading-relaxed text-primary/80">
                {product.description}
              </p>

              {/* Quantité + Panier */}
              <div className="mt-8 flex items-center gap-3">
                {/* Sélecteur quantité */}
                <div className="flex items-center gap-2 rounded-full border border-border bg-background px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-muted"
                    aria-label="Diminuer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-muted"
                    aria-label="Augmenter"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Bouton panier */}
                <button
                  type="button"
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) addItem(product);
                  }}
                  disabled={product.stock === 0}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary-glow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Ajouter au panier
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}