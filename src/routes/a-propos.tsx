import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — Hamza_Business" },
      { name: "description", content: "L'histoire d'Hamza_Business : faire rayonner les produits du Maroc au Sénégal." },
    ],
  }),
  component: () => (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-glow">Notre histoire</p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          Faire rayonner les trésors du Maroc, au-delà des frontières.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Hamza_Business est né d'une passion : partager l'authenticité des produits marocains —
          huiles d'argan, épices, cosmétiques, gourmandises — avec les familles du Sénégal et du
          Maroc. Nous travaillons en direct avec des coopératives et artisans pour garantir qualité,
          traçabilité et juste rémunération.
        </p>
      </main>
      <SiteFooter />
    </div>
  ),
});
