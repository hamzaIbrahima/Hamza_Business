import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Package, MapPin, Mail, Phone, ShoppingBag } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/lib/auth-store";
import { useOrders } from "@/lib/orders-store";
import { formatXOF, formatDate } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  preparing: "En préparation",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
};
const STATUS_TONE: Record<OrderStatus, string> = {
  pending: "bg-warning/15 text-warning-foreground",
  confirmed: "bg-primary/10 text-primary",
  preparing: "bg-primary/10 text-primary",
  shipped: "bg-primary/15 text-primary",
  delivered: "bg-success/15 text-success",
  cancelled: "bg-destructive/10 text-destructive",
};


export const Route = createFileRoute("/mon-compte")({
  head: () => ({
    meta: [
      { title: "Mon compte — Hamza_Business" },
      { name: "description", content: "Gérez votre compte et suivez vos commandes." },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const user = useAuth((s) => s.currentUser);
  const logout = useAuth((s) => s.logout);
  const allOrders = useOrders((s) => s.orders);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">Mon compte</h1>
          <p className="mt-3 text-muted-foreground">
            Connectez-vous pour suivre vos commandes et accélérer vos achats.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link
              to="/connexion"
              className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
            >
              Se connecter
            </Link>
            <Link
              to="/inscription"
              className="inline-flex h-11 items-center rounded-full border border-input bg-card px-6 text-sm font-semibold hover:border-primary"
            >
              Créer un compte
            </Link>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const myOrders = allOrders.filter(
    (o) => o.customerId === user.id || o.customerEmail === user.email,
  );

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">Bienvenue</p>
              <h1 className="font-display text-4xl font-bold">{user.fullName}</h1>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-input bg-card px-4 text-sm font-medium hover:border-destructive hover:text-destructive"
            >
              <LogOut className="h-4 w-4" /> Se déconnecter
            </button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr]">
            {/* Profile card */}
            <aside className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-bold">Mes informations</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{user.email}</span>
                </li>
                {user.phone && (
                  <li className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{user.phone}</span>
                  </li>
                )}
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{user.country === "SN" ? "Sénégal" : "Maroc"}</span>
                </li>
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
                Membre depuis le {formatDate(user.createdAt)}
              </p>
            </aside>

            {/* Orders */}
            <section>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold">Mes commandes</h2>
                <span className="text-sm text-muted-foreground">{myOrders.length} commande{myOrders.length > 1 ? "s" : ""}</span>
              </div>

              {myOrders.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold">Aucune commande pour le moment</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Vos prochaines commandes apparaîtront ici.
                  </p>
                  <Link
                    to="/catalogue"
                    className="mt-5 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-glow"
                  >
                    Découvrir le catalogue
                  </Link>
                </div>
              ) : (
                <ul className="mt-4 space-y-3">
                  {myOrders.map((order) => (
                    <li
                      key={order.id}
                      className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-primary" />
                            <Link
                              to="/commande/$id/confirmation"
                              params={{ id: order.id }}
                              className="font-display text-base font-semibold hover:text-primary"
                            >
                              {order.reference}
                            </Link>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {formatDate(order.createdAt)} · {order.items.length} article{order.items.length > 1 ? "s" : ""}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className={cn(
                            "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                            STATUS_TONE[order.status],
                          )}>
                            {STATUS_LABEL[order.status]}
                          </span>
                          <p className="mt-1 font-display text-lg font-bold text-primary">
                            {formatXOF(order.total)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}