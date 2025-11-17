"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type AuthUser = {
  id: number;
  email: string;
  nombre: string;
  roles: string[];
  token: string;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  logout: () => {},
  loading: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // 🟦 Cargar token del localStorage al refrescar la página
  useEffect(() => {
    const stored = localStorage.getItem("auth_user");
    if (!stored) {
      setLoading(false);
      return;
    }

    const parsed: AuthUser = JSON.parse(stored);

    // 🟦 Verificar token con /auth/me
    const verificar = async () => {
      try {
        const res = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${parsed.token}`,
          },
        });

        if (!res.ok) throw new Error("Token inválido");

        const data = await res.json();

        setUser({
          id: data.id,
          email: data.email,
          nombre: data.nombre,
          roles: data.roles,
          token: parsed.token,
        });
      } catch (err) {
        console.warn("Sesión expirada");
        localStorage.removeItem("auth_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verificar();
  }, [API_URL]);

  // 🟦 LOGIN
  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      throw new Error("Credenciales incorrectas");
    }

    const data = await res.json();

    const authUser: AuthUser = {
      id: data.user.id,
      email: data.user.email,
      nombre: data.user.nombre,
      roles: data.user.roles,
      token: data.accessToken,
    };

    setUser(authUser);
    localStorage.setItem("auth_user", JSON.stringify(authUser));
  };

  // 🟦 LOGOUT
  const logout = () => {
    localStorage.removeItem("auth_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
