import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { adminPath } from "@/lib/admin-path";

/** Guard for admin pages: must be signed in with Clerk AND on the email allowlist. */
export async function requireAdminPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect(adminPath("/login"));
  }

  if (!(await isAdminAuthenticated())) {
    redirect(adminPath("/forbidden"));
  }
}
