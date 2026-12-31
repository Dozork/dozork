import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
};

type AuthSession = {
  id: string;
  userId: string;
  expiresAt: string;
};

type SessionResponse = {
  user: AuthUser;
  session: AuthSession;
} | null;

type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "error";

type AuthContextValue = {
  user: AuthUser | null;
  session: AuthSession | null;
  status: AuthStatus;
  refreshSession: () => Promise<boolean>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const refreshSession = useCallback(async (): Promise<boolean> => {
    setStatus("loading");

    try {
      const response = await fetch("/api/auth/get-session", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to check your account session.");
      }

      const data = (await response.json()) as SessionResponse;

      if (!data?.user || !data?.session) {
        setUser(null);
        setSession(null);
        setStatus("unauthenticated");
        return false;
      }

      setUser(data.user);
      setSession(data.session);
      setStatus("authenticated");
      return true;
    } catch (error) {
      console.error("[Dozork Auth] Session check failed:", error);

      setUser(null);
      setSession(null);
      setStatus("error");
      return false;
    }
  }, []);

  const signOut = useCallback(async () => {
    const response = await fetch("/api/auth/sign-out", {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Unable to sign out. Please try again.");
    }

    setUser(null);
    setSession(null);
    setStatus("unauthenticated");
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        status,
        refreshSession,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
