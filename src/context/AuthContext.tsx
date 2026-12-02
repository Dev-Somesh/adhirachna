import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User as SupabaseUser, AuthChangeEvent } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/use-toast";

interface User extends SupabaseUser {
  role?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: Error | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_INIT_TIMEOUT_MS = 5000;

// Remove any persisted Supabase session so a stale token can't keep the
// client retrying a refresh on every page load.
function clearStoredSession() {
  try {
    Object.keys(localStorage)
      .filter((key) => /^sb-.*-auth-token$/.test(key) || key === 'supabase.auth.token')
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); nothing to clear.
  }
}

function isNetworkError(err: unknown) {
  const message = err instanceof Error ? err.message : String(err ?? '');
  return /failed to fetch|networkerror|load failed|fetch failed/i.test(message);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const navigate = useNavigate();

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Get initial session. If a stored session can't be refreshed (for
        // example the auth server is unreachable), getSession() keeps retrying
        // and never resolves, which left the whole app on a blank loader.
        // Give up after a few seconds and treat the visitor as signed out.
        const sessionResult = await Promise.race([
          supabase.auth.getSession(),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), AUTH_INIT_TIMEOUT_MS)),
        ]);

        if (!sessionResult || sessionResult.error) {
          console.warn('Auth session could not be restored; continuing signed out.', sessionResult?.error);
          clearStoredSession();
          return;
        }

        const initialSession = sessionResult.data.session;

        if (initialSession) {
          setSession(initialSession);
          setUser(initialSession.user);
          setIsAuthenticated(true);
          
          // Get user role
          try {
            const { data: roleData, error: roleError } = await supabase
              .from('user_roles')
              .select('role')
              .eq('user_id', initialSession.user.id)
              .single();

            if (!roleError && roleData) {
              setUser({ ...initialSession.user, role: roleData.role });
            } else {
              // If no role found, set a default role
              setUser({ ...initialSession.user, role: 'user' });
            }
          } catch (err) {
            console.error('Error fetching user role:', err);
            // Set default role if table doesn't exist or other error
            setUser({ ...initialSession.user, role: 'user' });
          }
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        clearStoredSession();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
      console.log('Auth state change:', event, !!currentSession);
      
      try {
        if (currentSession) {
          setSession(currentSession);
          setUser(currentSession.user);
          setIsAuthenticated(true);
          
          if (event === 'SIGNED_IN') {
            // Get user role after sign in
            try {
              const { data: roleData, error: roleError } = await supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', currentSession.user.id)
                .single();

              if (!roleError && roleData) {
                setUser({ ...currentSession.user, role: roleData.role });
              } else {
                // If no role found, set a default role
                setUser({ ...currentSession.user, role: 'user' });
              }
            } catch (err) {
              console.error('Error fetching user role:', err);
              // Set default role if table doesn't exist or other error
              setUser({ ...currentSession.user, role: 'user' });
            }
          }
        } else {
          setSession(null);
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Error handling auth state change:', err);
        setError(err as Error);
        toast({
          title: "Authentication Error",
          description: "Failed to handle authentication state change",
          variant: "destructive",
        });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setIsLoading(true);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) throw error;
      
      if (data.session) {
        setSession(data.session);
        setUser(data.session.user);
        setIsAuthenticated(true);
        
        // Get user role after successful sign in
        try {
          const { data: roleData, error: roleError } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', data.session.user.id)
            .single();

          if (!roleError && roleData) {
            setUser({ ...data.session.user, role: roleData.role });
          } else {
            // If no role found, set a default role
            setUser({ ...data.session.user, role: 'user' });
          }
        } catch (err) {
          console.error('Error fetching user role:', err);
          // Set default role if table doesn't exist or other error
          setUser({ ...data.session.user, role: 'user' });
        }
        
        navigate('/admin');
      }
    } catch (err) {
      console.error('Error signing in:', err);
      const friendly = isNetworkError(err)
        ? new Error('The login service is unreachable right now. Please try again later.')
        : (err as Error);
      setError(friendly);
      throw friendly;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setError(null);
      setIsLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setSession(null);
      setUser(null);
      setIsAuthenticated(false);
      navigate('/login');
    } catch (err) {
      console.error('Error signing out:', err);
      setError(err as Error);
      toast({
        title: "Logout Failed",
        description: err instanceof Error ? err.message : "An error occurred during logout",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    session,
    isAuthenticated,
    isLoading,
    error,
    signIn,
    signOut
  };

  // Always render the app. Public pages must never wait on auth; admin
  // routes handle the loading state themselves (see ProtectedRoute).
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
} 