import { TeacherPreview } from "@/components/browser-demo/Teacher";

export default function Page({ params }: { params: { id: string } }) {
  return <TeacherPreview id={params.id} />;
}
