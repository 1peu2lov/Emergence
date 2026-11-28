import { auth, currentUser } from "@clerk/nextjs/server";

function getAllowedAdminEmail() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!email) {
    throw new Error("ADMIN_EMAIL is not set");
  }
  return email;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const { userId } = await auth();
    if (!userId) return false;

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress?.toLowerCase();
    if (!email) return false;

    return email === getAllowedAdminEmail();
  } catch {
    return false;
  }
}

export async function requireAdminAccess() {
  const ok = await isAdminAuthenticated();
  if (!ok) {
    throw new Error("Non authentifié.");
  }
}
