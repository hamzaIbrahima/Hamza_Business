import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatXOF } from "@/lib/format";
import { useCart } from "@/lib/cart-store";
import { CATEGORY_LABELS } from "@/lib/mock/products";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
      <Link
        to="/produit/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-square overflow-hidden bg-muted"
      >
        {product.compareAtPrice && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-destructive px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-destructive-foreground">
            Promo
          </span>
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {CATEGORY_LABELS[product.category]}
        </p>
        <Link
          to="/produit/$slug"
          params={{ slug: product.slug }}
          className="mt-1 line-clamp-2 font-display text-base font-semibold text-foreground hover:text-primary"
        >
          {product.name}
        </Link>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{product.shortDescription}</p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <p className="font-display text-lg font-bold text-primary">{formatXOF(product.price)}</p>
            {product.compareAtPrice && (
              <p className="text-xs text-muted-foreground line-through">
                {formatXOF(product.compareAtPrice)}
              </p>
            )}
            <p className="text-[11px] text-muted-foreground">{product.unit}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-glow"
            aria-label={`Ajouter ${product.name} au panier`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
