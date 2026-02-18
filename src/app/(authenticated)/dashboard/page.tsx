/**
 * DashboardPage
 * ----
 * This is the main dashboard page for authenticated users.
 * It displays user-specific information and provides access to various features.
 * 
 * @packageDocumentation
 * @module DashboardPage
 */
import DashboardClient from "./DashboardClient"
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  return <DashboardClient user={user} supabase={supabase} />;
}
