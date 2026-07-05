import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hamza_Business" },
      { name: "description", content: "Contactez Hamza_Business au Sénégal et au Maroc." },
    ],
  }),
  component: () => (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Contactez-nous</h1>
        <p className="mt-4 text-muted-foreground">
          Une question sur un produit, votre commande ou la livraison ? Nous sommes là.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Mail, label: "Email", value: "hamza-business@gmail.com" },
            { icon: Phone, label: "Téléphone", value: "+212 6 799 40 601" },
            { icon: MapPin, label: "Adresses", value: "Dakar · Casablanca" },
          ].map((i) => (
            <div key={i.label} className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <i.icon className="h-5 w-5 text-primary" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{i.label}</p>
              <p className="mt-1 font-medium">{i.value}</p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  ),
});
