import { AttemptReview } from "@/components/browser-demo/Student";

export default function Page({ params }: { params: { id: string } }) {
  return <AttemptReview id={params.id} />;
}
