import { SignIn } from "@clerk/nextjs";
import AccountsOffline from "@/components/common/AccountsOffline";

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center py-6">
      <SignIn />
      <AccountsOffline />
    </div>
  );
}
