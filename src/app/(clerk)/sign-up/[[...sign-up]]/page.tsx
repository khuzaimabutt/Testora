import { SignUp } from "@clerk/nextjs";
import AccountsOffline from "@/components/common/AccountsOffline";

export default function Page() {
  return (
    <div className="flex flex-col items-center py-6">
      <SignUp />
      <AccountsOffline />
    </div>
  );
}
