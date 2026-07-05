import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, Loader2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/connexion")({
  head: () => ({
    meta: [
      { title: "Connexion — Hamza_Business" },
      { name: "description", content: "Connectez-vous à votre compte Hamza_Business." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const login = useAuth((s) => s.login);
  const navigate = useNavigate();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const user = useAuth.getState().currentUser;
    const destination = user?.role === "admin" ? "/admin" : "/mon-compte";
    await navigate({ to: destination });
    router.invalidate();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-gradient-to-b from-accent/40 to-background">
        <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
            <h1 className="font-display text-3xl font-bold">Connexion</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Bon retour parmi nous.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <Field
                icon={<Mail className="h-4 w-4" />}
                type="email"
                label="Email"
                value={email}
                onChange={setEmail}
                placeholder="vous@exemple.com"
                required
              />
              <Field
                icon={<Lock className="h-4 w-4" />}
                type="password"
                label="Mot de passe"
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                required
              />

              {error && (
                <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary-glow disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Se connecter
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Pas encore de compte ?{" "}
              <Link to="/inscription" className="font-semibold text-primary hover:underline">
                Créer un compte
              </Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({
  icon, label, value, onChange, type = "text", placeholder, required,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="relative block">
        {icon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={`h-11 w-full rounded-lg border border-input bg-background text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30 ${icon ? "pl-10 pr-3" : "px-3"}`}
        />
      </span>
    </label>
  );
}