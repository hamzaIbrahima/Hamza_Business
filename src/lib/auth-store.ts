import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Customer, Country } from "./types";
import { apiFetch, setAuthToken, USE_MOCKS } from "./api/client";

interface RegisterForm {
  fullName: string;
  email: string;
  phone: string;
  country: Country;
  password: string;
}

type AuthResult = { ok: true } | { ok: false; error: string };

interface AuthState {
  currentUser: Customer | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (form: RegisterForm) => Promise<AuthResult>;
  logout: () => void;
  fetchMe: () => Promise<void>;
}

function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    const match = err.message.match(/"message":"([^"]+)"/);
    if (match) return match[1];
    if (err.message.includes("401") || err.message.includes("422")) {
      return "Email ou mot de passe incorrect.";
    }
    return err.message;
  }
  return "Une erreur est survenue. Veuillez réessayer.";
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      currentUser: null,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          if (USE_MOCKS) {
            await new Promise((r) => setTimeout(r, 400));

            // Compte admin
            if (email === "admin@hamza-business.com" && password === "admin2007") {
              const adminUser: Customer = {
                id: "admin",
                email,
                fullName: "Administrateur",
                country: "MA",
                createdAt: new Date().toISOString(),
                role: "admin",
              };
              set({ currentUser: adminUser, isLoading: false });
              return { ok: true };
            }

            // Compte client normal
            const fakeUser: Customer = {
              id: "mock_user",
              email,
              fullName: "Client Test",
              country: "SN",
              createdAt: new Date().toISOString(),
              role: "customer",
            };
            set({ currentUser: fakeUser, isLoading: false });
            return { ok: true };
          }

          const res = await apiFetch<{ token: string; customer: Customer }>(
            "/api/auth/login",
            { method: "POST", body: JSON.stringify({ email, password }) },
          );
          setAuthToken(res.token);
          set({ currentUser: res.customer, isLoading: false });
          return { ok: true };
        } catch (err) {
          set({ isLoading: false });
          return { ok: false, error: extractErrorMessage(err) };
        }
      },

      register: async (form) => {
        set({ isLoading: true });
        try {
          if (USE_MOCKS) {
            await new Promise((r) => setTimeout(r, 400));
            const fakeUser: Customer = {
              id: "mock_user",
              email: form.email,
              fullName: form.fullName,
              phone: form.phone || undefined,
              country: form.country,
              createdAt: new Date().toISOString(),
              role: "customer",
            };
            set({ currentUser: fakeUser, isLoading: false });
            return { ok: true };
          }

          const res = await apiFetch<{ token: string; customer: Customer }>(
            "/api/auth/register",
            {
              method: "POST",
              body: JSON.stringify({
                email: form.email,
                password: form.password,
                password_confirmation: form.password,
                full_name: form.fullName,
                phone: form.phone || undefined,
                country: form.country,
              }),
            },
          );
          setAuthToken(res.token);
          set({ currentUser: res.customer, isLoading: false });
          return { ok: true };
        } catch (err) {
          set({ isLoading: false });
          return { ok: false, error: extractErrorMessage(err) };
        }
      },

      logout: () => {
        setAuthToken(null);
        set({ currentUser: null });
        if (!USE_MOCKS) {
          apiFetch("/api/auth/logout", { method: "POST" }).catch(() => {});
        }
      },

      fetchMe: async () => {
        if (USE_MOCKS) return;
        try {
          const customer = await apiFetch<Customer>("/api/auth/me");
          set({ currentUser: customer });
        } catch {
          setAuthToken(null);
          set({ currentUser: null });
        }
      },
    }),
    { name: "hamza-auth" },
  ),
);