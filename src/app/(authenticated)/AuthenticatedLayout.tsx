/**
 * Authenticated Layout
 * ----
 * This layout is used for all authenticated routes.
 * It includes the authenticated navbar and wraps the content
 * in the appropriate layout for authenticated users.
 * 
 * @packageDocumentation
 * @module AuthenticatedLayout
 */

import { AuthenticatedNavbar } from "@/components/navigation/AuthenticatedNavbar";

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AuthenticatedNavbar />
      <main>{children}</main>
    </>
  );
}