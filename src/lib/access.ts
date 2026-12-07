// Who may do what. Pure rules, so they can be tested without a database or sign-in service.

export type Viewer = { id: string; role?: string | null };
export type TestFacts = { userId: string; published: boolean; price: number };

export function isSignupRole(role: string): boolean {
  return role === "student" || role === "instructor";
}

export function isAdmin(viewer: Viewer): boolean {
  return Boolean(viewer.id) && viewer.role === "admin";
}

export function canManageTest(viewer: Viewer, test: Pick<TestFacts, "userId">): boolean {
  return isAdmin(viewer) || (viewer.role === "instructor" && viewer.id === test.userId);
}

export function canSitTest(viewer: Viewer, test: TestFacts, hasPaid: boolean): boolean {
  if (!viewer.id) return false;
  if (canManageTest(viewer, test)) return true;
  return test.published && (test.price === 0 || hasPaid);
}

export function canSeePerson(viewer: Viewer, personId: string): boolean {
  return isAdmin(viewer) || (Boolean(viewer.id) && viewer.id === personId);
}

export function paymentMatches(
  intent: { status: string; amount_received: number; metadata: Record<string, string> | null },
  want: { testId: number; userId: string; price: number }
): boolean {
  return (
    intent.status === "succeeded" &&
    intent.amount_received === want.price * 100 &&
    intent.metadata?.testId === String(want.testId) &&
    intent.metadata?.userId === want.userId
  );
}
