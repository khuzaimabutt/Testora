import { redirect } from "next/navigation";
import Chat from "@/components/common/Chat";
import { aiReady } from "@/lib/ai";
import { getViewer } from "@/lib/guard";

export default async function ChatPage() {
  const { role } = await getViewer();
  if (role !== "instructor" && role !== "admin") redirect("/dashboard");
  if (!(await aiReady())) redirect("/dashboard/test/create-test");
  return <Chat />;
}
