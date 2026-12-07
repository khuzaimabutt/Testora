import { SignIn } from "@clerk/nextjs";
import SignedOutShell from "@/components/site/SignedOutShell";

export default function SignInPage() {
  return (
    <SignedOutShell>
      <SignIn />
    </SignedOutShell>
  );
}
