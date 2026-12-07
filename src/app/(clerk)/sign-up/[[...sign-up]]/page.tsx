import { SignUp } from "@clerk/nextjs";
import SignedOutShell from "@/components/site/SignedOutShell";

export default function Page() {
  return (
    <SignedOutShell>
      <SignUp />
    </SignedOutShell>
  );
}
