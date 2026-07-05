import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Truck, ShieldCheck, Sparkles, Leaf } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { listFeaturedProducts } from "@/lib/api/products";
import { CATEGORY_LABELS } from "@/lib/mock/products";
import heroImage from "@/assets/hero-products.jpg";

const featuredQuery = queryOptions({
  queryKey: ["products", "featured"],
  queryFn: () => listFeaturedProducts(),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hamza_Business — Saveurs et trésors du Maroc, livrés au Sénégal" },
      {
        name: "description",
        content:
          "Découvrez notre sélection de produits alimentaires et cosmétiques authentiques du Maroc. Livraison rapide au Sénégal et au Maroc, paiement sécurisé.",
      },
      { property: "og:title", content: "Hamza_Business — L'authentique du Maroc" },
      {
        property: "og:description",
        content:
          "Huile d'argan, amlou, épices, cosmétiques bio… Produits artisanaux marocains livrés chez vous.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(featuredQuery),
  component: HomePage,
  errorComponent: ({ error }) => (
    <div className="flex min-h-screen items-center justify-center px-4 text-center">
      <p className="text-sm text-muted-foreground">Une erreur est survenue : {error.message}</p>
    </div>
  ),
});

const CATEGORIES = (Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map(
  (key) => ({ key, label: CATEGORY_LABELS[key] }),
);

function HomePage() {
  const { data: featured } = useSuspenseQuery(featuredQuery);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-hero)]" />
          <div className="absolute inset-0 -z-10 opacity-30">
            <img src={heroImage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[oklch(0.18_0.06_260)]/55" />
          </div>

          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-28 lg:px-8">
            <div className="flex flex-col justify-center text- color= 07204e4d">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-gold backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Artisanat marocain
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                Les saveurs et trésors du <span className="text-gold">Maroc</span>,<br />
                livrés chez vous.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-07204e4d sm:text-base">
                Huiles d'argan, épices, amlou, cosmétiques naturels… Sélectionnés directement auprès
                de coopératives et artisans, et livrés au Sénégal comme au Maroc.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/catalogue"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-elegant)] transition-all hover:scale-[1.02]"
                >
                  Découvrir le catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/a-propos"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-143D8D bg-white/5 px-7 py-3.5 text-sm font-semibold text-143D8D backdrop-blur transition-colors hover:scale-[1.02] hover:bg-gold"
                >
                  Notre histoire
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-143D8D">
                <div>
                  <dt className="text-2xl font-display font-bold text-143D8D">100%</dt>
                  <dd className="text-sm text-143D8D">Origine Maroc</dd>
                </div>
                <div>
                  <dt className="text-2xl font-display font-bold text-143D8D">2 pays</dt>
                  <dd className="text-sm text-143D8D">Sénégal & Maroc</dd>
                </div>
                <div>
                  <dt className="text-2xl font-display font-bold text-143D8D">48h</dt>
                  <dd className="text-sm text-143D8D">Expédition rapide</dd>
                </div>
              </dl>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 rounded-3xl bg-gold/20 blur-3xl" />
              <img
                src={heroImage}
                alt="Sélection de produits marocains"
                className="relative h-full max-h-[560px] w-full rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
              />
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
            {[
              { icon: Truck, title: "Livraison rapide", text: "Sénégal & Maroc" },
              { icon: ShieldCheck, title: "Paiement sécurisé", text: "Carte, Wave, OM" },
              { icon: Leaf, title: "Produits authentiques", text: "Origine certifiée" },
              { icon: Sparkles, title: "Soutien artisans", text: "Coopératives locales" },
            ].map((f) => (
              <div key={f.title} className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-glow">
                Nos univers
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
                Explorez par catégorie
              </h2>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((c, i) => (
              <Link
                key={c.key}
                to="/catalogue"
                className="group relative flex aspect-square items-end overflow-hidden rounded-xl bg-[image:var(--gradient-primary)] p-5 text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
                style={{
                  backgroundPosition: `${(i % 3) * 30}% ${(i % 2) * 50}%`,
                }}
              >
                <div className="absolute inset-0 bg-[oklch(0.18_0.06_260)]/30 transition-opacity group-hover:opacity-0" />
                <div className="relative">
                  <h3 className="font-display text-lg font-bold">{c.label}</h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-white/85">
                    Voir <ArrowRight className="h-3 w-3" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured products */}
        <section className="bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-glow">
                  Sélection
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
                  Nos produits vedettes
                </h2>
              </div>
              <Link
                to="/catalogue"
                className="hidden items-center gap-1 text-sm font-semibold text-primary hover:text-primary-glow sm:inline-flex"
              >
                Tout voir <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] px-8 py-16 text-center text-white sm:px-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary-glow/30 blur-3xl" />
            <h2 className="relative font-display text-3xl font-bold sm:text-4xl">
              Un savoir-faire ancestral, à portée de clic
            </h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-white/75">
              Chaque produit Hamza_Business soutient des artisans et coopératives marocaines.
              Commandez en toute confiance, nous nous occupons du reste.
            </p>
            <Link
              to="/catalogue"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-elegant)] transition-transform hover:scale-[1.02]"
            >
              Voir tous les produits
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}