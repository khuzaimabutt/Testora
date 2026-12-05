import { TakeTest } from "@/components/browser-demo/Student";

export default function Page({ params }: { params: { id: string } }) {
  return <TakeTest id={params.id} />;
}
