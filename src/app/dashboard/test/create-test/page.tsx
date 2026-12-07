import { redirect } from "next/navigation";
import { getSpecificTest } from "@/lib/queries";
import { canManageTest } from "@/lib/access";
import { getViewer } from "@/lib/guard";
import CreateTest from "@/components/layout/CreateTest";

export default async function CreateTestPage({ searchParams }: { searchParams: { type?: string; id?: string } }) {
  const viewer = await getViewer();
  if (viewer.role !== "instructor" && viewer.role !== "admin") redirect("/dashboard");

  const editing = searchParams.id ? await getSpecificTest(Number(searchParams.id) || 0) : null;
  if (searchParams.id && (!editing || !canManageTest(viewer, editing))) redirect("/dashboard/test");

  return <CreateTest testData={(editing ?? undefined) as never} type={editing ? "edit" : searchParams.type ?? ""} />;
}
