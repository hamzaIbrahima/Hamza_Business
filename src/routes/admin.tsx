import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MOCK_PRODUCTS, CATEGORY_LABELS } from "@/lib/mock/products";
import { formatXOF } from "@/lib/format";
import { useAuth } from "@/lib/auth-store";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  TrendingUp,
  Eye,
  Pencil,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — Hamza_Business" }],
  }),
  component: AdminPage,
});

const MOCK_ORDERS = [
  { id: "CMD-001", client: "Amadou Diallo", total: 19000, status: "livré", date: "2026-06-28", produits: 2 },
  { id: "CMD-002", client: "Fatou Ndiaye", total: 34500, status: "en cours", date: "2026-07-01", produits: 3 },
  { id: "CMD-003", client: "Moussa Traoré", total: 12000, status: "en attente", date: "2026-07-02", produits: 1 },
  { id: "CMD-004", client: "Aïcha Mbaye", total: 27000, status: "livré", date: "2026-06-25", produits: 4 },
  { id: "CMD-005", client: "Omar Sy", total: 9500, status: "annulé", date: "2026-06-30", produits: 1 },
];

const MOCK_USERS = [
  { id: "u1", name: "Amadou Diallo", email: "amadou@gmail.com", commandes: 3, total: 58000, date: "2026-05-10" },
  { id: "u2", name: "Fatou Ndiaye", email: "fatou@gmail.com", commandes: 1, total: 34500, date: "2026-06-01" },
  { id: "u3", name: "Moussa Traoré", email: "moussa@gmail.com", commandes: 2, total: 21500, date: "2026-06-15" },
  { id: "u4", name: "Aïcha Mbaye", email: "aicha@gmail.com", commandes: 4, total: 97000, date: "2026-05-20" },
  { id: "u5", name: "Omar Sy", email: "omar@gmail.com", commandes: 1, total: 9500, date: "2026-06-30" },
];

const TABS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "produits", label: "Produits", icon: Package },
  { key: "commandes", label: "Commandes", icon: ShoppingBag },
  { key: "utilisateurs", label: "Utilisateurs", icon: Users },
];

const statusColor: Record<string, string> = {
  "livré": "bg-emerald-100 text-emerald-700",
  "en cours": "bg-blue-100 text-blue-700",
  "en attente": "bg-yellow-100 text-yellow-700",
  "annulé": "bg-red-100 text-red-700",
};

const statusIcon: Record<string, React.ReactNode> = {
  "livré": <CheckCircle className="h-3.5 w-3.5" />,
  "en cours": <TrendingUp className="h-3.5 w-3.5" />,
  "en attente": <Clock className="h-3.5 w-3.5" />,
  "annulé": <XCircle className="h-3.5 w-3.5" />,
};

function AdminPage() {
  const currentUser = useAuth((s) => s.currentUser);
  const navigate = useNavigate();
  const [tab, setTab] = useState("dashboard");

  // Protection : redirige si pas admin
  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center px-4 text-center">
          <div>
            <p className="text-xl font-bold text-foreground">Accès refusé</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Vous devez être administrateur pour accéder à cette page.
            </p>
            <button
              type="button"
              onClick={() => navigate({ to: "/connexion" })}
              className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
            >
              Se connecter
            </button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const totalVentes = MOCK_ORDERS.filter(o => o.status === "livré").reduce((acc, o) => acc + o.total, 0);
  const totalCommandes = MOCK_ORDERS.length;
  const totalProduits = MOCK_PRODUCTS.length;
  const totalUtilisateurs = MOCK_USERS.length;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground">Administration</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Connecté en tant que <strong>{currentUser.fullName}</strong>
            </p>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex gap-2 overflow-x-auto border-b border-border">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors border-b-2 -mb-px ${
                  tab === t.key
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </div>

          {/* Dashboard */}
          {tab === "dashboard" && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Ventes totales", value: formatXOF(totalVentes), icon: TrendingUp, color: "text-emerald-600 bg-emerald-50" },
                  { label: "Commandes", value: totalCommandes, icon: ShoppingBag, color: "text-blue-600 bg-blue-50" },
                  { label: "Produits", value: totalProduits, icon: Package, color: "text-purple-600 bg-purple-50" },
                  { label: "Utilisateurs", value: totalUtilisateurs, icon: Users, color: "text-orange-600 bg-orange-50" },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${s.color}`}>
                      <s.icon className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-2xl font-bold text-foreground">{s.value}</p>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Dernières commandes */}
              <div className="mt-8 rounded-xl border border-border bg-card shadow-sm">
                <div className="border-b border-border px-6 py-4">
                  <h2 className="font-semibold text-foreground">Dernières commandes</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Statut</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {MOCK_ORDERS.map((o) => (
                        <tr key={o.id} className="hover:bg-muted/30">
                          <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{o.id}</td>
                          <td className="px-6 py-4 font-medium text-foreground">{o.client}</td>
                          <td className="px-6 py-4 font-semibold text-primary">{formatXOF(o.total)}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[o.status]}`}>
                              {statusIcon[o.status]}
                              {o.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">{o.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Produits */}
          {tab === "produits" && (
            <div className="rounded-xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <h2 className="font-semibold text-foreground">Produits ({MOCK_PRODUCTS.length})</h2>
                <button
                  type="button"
                  className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-glow"
                >
                  + Ajouter un produit
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Produit</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Catégorie</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Prix</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {MOCK_PRODUCTS.map((p) => (
                      <tr key={p.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="h-10 w-10 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-semibold text-foreground">{p.name}</p>
                              <p className="text-xs text-muted-foreground">{p.unit}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{CATEGORY_LABELS[p.category]}</td>
                        <td className="px-6 py-4 font-semibold text-primary">{formatXOF(p.price)}</td>
                        <td className="px-6 py-4">
                          <span className={`font-semibold ${p.stock > 20 ? "text-emerald-600" : p.stock > 0 ? "text-yellow-600" : "text-red-600"}`}>
                            {p.stock}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.active ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                            {p.active ? "Actif" : "Inactif"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Link
                              to="/produit/$slug"
                              params={{ slug: p.slug }}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </Link>
                            <button
                              type="button"
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-blue-500 hover:text-white"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-destructive hover:text-destructive-foreground"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Commandes */}
          {tab === "commandes" && (
            <div className="rounded-xl border border-border bg-card shadow-sm">
              <div className="border-b border-border px-6 py-4">
                <h2 className="font-semibold text-foreground">Commandes ({MOCK_ORDERS.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Produits</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {MOCK_ORDERS.map((o) => (
                      <tr key={o.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{o.id}</td>
                        <td className="px-6 py-4 font-medium text-foreground">{o.client}</td>
                        <td className="px-6 py-4 text-muted-foreground">{o.produits} article(s)</td>
                        <td className="px-6 py-4 font-semibold text-primary">{formatXOF(o.total)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[o.status]}`}>
                            {statusIcon[o.status]}
                            {o.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{o.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Utilisateurs */}
          {tab === "utilisateurs" && (
            <div className="rounded-xl border border-border bg-card shadow-sm">
              <div className="border-b border-border px-6 py-4">
                <h2 className="font-semibold text-foreground">Utilisateurs ({MOCK_USERS.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nom</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Commandes</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total dépensé</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Inscrit le</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {MOCK_USERS.map((u) => (
                      <tr key={u.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                              {u.name.charAt(0)}
                            </div>
                            <span className="font-medium text-foreground">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{u.email}</td>
                        <td className="px-6 py-4 text-center font-semibold text-foreground">{u.commandes}</td>
                        <td className="px-6 py-4 font-semibold text-primary">{formatXOF(u.total)}</td>
                        <td className="px-6 py-4 text-muted-foreground">{u.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>

      <SiteFooter />
    </div>
  );
}