import { createBrowserClient, createServerClient, isBrowser } from "@supabase/ssr";
import { cookies } from "next/headers";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string; role: string; status: string; created_at: string };
        Insert: { id: string; email: string; role?: string; status?: string };
        Update: { role?: string; status?: string };
      };
      vehicles: {
        Row: { id: string; owner_id: string; status: string; make: string; model: string };
        Insert: { owner_id: string; status: string; make: string; model: string };
        Update: { status?: string };
      };
      rentals: {
        Row: { id: string; driver_id: string; vehicle_id: string; status: string };
        Insert: { driver_id: string; vehicle_id: string; status: string };
        Update: { status?: string };
      };
    };
  };
};

export async function createClient() {
  if (isBrowser()) {
    return createBrowserClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  const cookieStore = await cookies();
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: Record<string, any> }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // ignore
          }
        },
      },
    }
  );
}
