import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { listProducts } from "@/lib/api/products";
import { CATEGORY_LABELS } from "@/lib/mock/products";
import type { ProductCategory } from "@/lib/types";
import { formatXOF } from "@/lib/format";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const SORT_LABELS: Record<SortKey, string> = {
  featured: "Recommandés",
  newest: "Nouveautés",
  "price-asc": "Prix croissant",
  "price-desc": "Prix décroissant",
};

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [ProductCategory, string][];

export const Route = createFileRoute("/catalogue")({
  head: () => ({
    meta: [
      { title: "Catalogue — Hamza_Business" },
      {
        name: "description",
        content:
          "Découvrez notre catalogue de produits alimentaires et cosmétiques authentiques du Maroc, livrés au Sénégal et au Maroc.",
      },
      { property: "og:title", content: "Catalogue — Hamza_Business" },
      {
        property: "og:description",
        content: "Huiles, épices, cosmétiques et gourmandises du Maroc.",
      },
    ],
  }),
  component: CataloguePage,
});

function CataloguePage() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: listProducts,
  });

  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<Set<ProductCategory>>(new Set());
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const priceCeiling = useMemo(() => {
    const m = products.reduce((acc, p) => Math.max(acc, p.price), 0);
    return Math.max(15000, Math.ceil(m / 1000) * 1000);
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (categories.size > 0 && !categories.has(p.category)) return false;
      if (p.price > maxPrice) return false;
      if (q && !`${p.name} ${p.shortDescription} ${p.origin}`.toLowerCase().includes(q))
        return false;
      return true;
    });
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case "featured":
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [products, search, categories, maxPrice, sort]);

  const toggleCategory = (c: ProductCategory) => {
    setCategories((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
  };

  const resetAll = () => {
    setSearch("");
    setCategories(new Set());
    setMaxPrice(priceCeiling);
    setSort("featured");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Page header */}
        <section className="border-b border-border bg-gradient-to-b from-accent/40 to-background">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <nav className="mb-3 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">Accueil</Link>
              <span className="mx-1.5">/</span>
              <span className="text-foreground">Catalogue</span>
            </nav>
            <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
              Notre catalogue
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              {products.length} produits authentiques venus du Maroc — huiles,
              épices, cosmétiques et gourmandises.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Toolbar */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un produit, une origine…"
                className="h-11 w-full rounded-full border border-input bg-card pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-input bg-card px-4 text-sm font-medium hover:border-primary lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtres
                {categories.size > 0 && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                    {categories.size}
                  </span>
                )}
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-11 rounded-full border border-input bg-card px-4 text-sm font-medium outline-none focus:border-primary"
              >
                {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                  <option key={k} value={k}>
                    Trier : {SORT_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Filters */}
            <aside
              className={cn(
                "lg:block",
                filtersOpen ? "block" : "hidden",
              )}
            >
              <div className="sticky top-24 space-y-6 rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold">Filtres</h2>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Réinitialiser
                  </button>
                </div>

                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Catégories
                  </h3>
                  <ul className="space-y-2">
                    {CATEGORIES.map(([key, label]) => {
                      const count = products.filter((p) => p.category === key).length;
                      const checked = categories.has(key);
                      return (
                        <li key={key}>
                          <label className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-accent">
                            <span className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCategory(key)}
                                className="h-4 w-4 accent-primary"
                              />
                              {label}
                            </span>
                            <span className="text-xs text-muted-foreground">{count}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Prix maximum
                  </h3>
                  <input
                    type="range"
                    min={1000}
                    max={priceCeiling}
                    step={500}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>1 000 FCFA</span>
                    <span className="font-semibold text-foreground">
                      ≤ {formatXOF(maxPrice)}
                    </span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Results */}
            <section>
              {/* Active chips */}
              {(categories.size > 0 || search) && (
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {search && (
                    <Chip onRemove={() => setSearch("")}>« {search} »</Chip>
                  )}
                  {[...categories].map((c) => (
                    <Chip key={c} onRemove={() => toggleCategory(c)}>
                      {CATEGORY_LABELS[c]}
                    </Chip>
                  ))}
                </div>
              )}

              <p className="mb-4 text-sm text-muted-foreground">
                {filtered.length} produit{filtered.length > 1 ? "s" : ""}
              </p>

              {isLoading ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-80 animate-pulse rounded-xl bg-muted" />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
                  <p className="font-display text-lg font-semibold">Aucun produit trouvé</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Essayez d'ajuster vos filtres ou votre recherche.
                  </p>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="mt-4 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Chip({ children, onRemove }: { children: React.ReactNode; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium">
      {children}
      <button
        type="button"
        onClick={onRemove}
        className="rounded-full p-0.5 hover:bg-accent"
        aria-label="Retirer le filtre"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}