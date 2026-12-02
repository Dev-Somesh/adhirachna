import { createClient, PostgrestError } from '@supabase/supabase-js';

const envUrl = import.meta.env.VITE_SUPABASE_URL;
const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(envUrl && envKey);

if (!isSupabaseConfigured) {
  // Do not throw here: this module loads with the whole app, and a throw
  // blanks every page. Use a placeholder so only auth calls fail.
  console.warn('Supabase is not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). Login is disabled.');
}

const supabaseUrl = envUrl || 'https://supabase-not-configured.invalid';
const supabaseAnonKey = envKey || 'not-configured';

// Create Supabase client with enhanced error handling
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce',
    storage: {
      getItem: (key) => {
        if (typeof window !== 'undefined') {
          return localStorage.getItem(key);
        }
        return null;
      },
      setItem: (key, value) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem(key, value);
        }
      },
      removeItem: (key) => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem(key);
        }
      }
    }
  },
  global: {
    headers: {
      'x-application-name': 'adhirachna'
    }
  }
});

// Add error logging for Supabase operations
supabase.auth.onAuthStateChange((event, session) => {
  console.log('Supabase auth state change:', {
    event,
    hasSession: !!session,
    timestamp: new Date().toISOString()
  });

  // Store session in localStorage for persistence
  if (session) {
    localStorage.setItem('supabase.auth.token', JSON.stringify(session));
  } else {
    localStorage.removeItem('supabase.auth.token');
  }
});

// Add global error handler
const handleSupabaseError = (error: PostgrestError) => {
  console.error('Supabase operation error:', {
    error: error.message,
    code: error.code,
    details: error.details,
    timestamp: new Date().toISOString()
  });
  
  // Store error in session storage for debugging
  try {
    sessionStorage.setItem('supabaseError', JSON.stringify({
      error: error.message,
      code: error.code,
      details: error.details,
      timestamp: new Date().toISOString()
    }));
  } catch (e) {
    console.error('Failed to store Supabase error:', e);
  }
};

// Export error handler for use in components
export { handleSupabaseError }; 