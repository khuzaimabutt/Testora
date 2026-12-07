// Server-side helpers: who is asking, and AI use limits.
import { auth } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { canSeePerson, isAdmin, type Viewer } from "@/lib/access";

export async function getViewer(): Promise<Viewer> {
  const { userId } = auth();
  if (!userId) return { id: "" };
  const user = await db.user.findUnique({ where: { id: userId }, select: { role: true } });
  return { id: userId, role: user?.role };
}

export async function requireAdminPage() {
  if (!isAdmin(await getViewer())) redirect("/dashboard");
}

export async function requirePersonPage(personId: string) {
  if (!canSeePerson(await getViewer(), personId)) redirect("/dashboard");
}

export async function hasPaid(userId: string, testId: number) {
  return Boolean(await db.payment.findFirst({ where: { userId, testId, status: "completed" }, select: { id: true } }));
}
