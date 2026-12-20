import { auth, currentUser } from "@clerk/nextjs/server";

function getAllowedAdminEmails() {
  const emails = (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (emails.length === 0) {
    throw new Error("ADMIN_EMAIL is not set");
  }

  return emails;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const { userId } = await auth();
    if (!userId) return false;

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress?.toLowerCase();
    if (!email) return false;

    return getAllowedAdminEmails().includes(email);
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
