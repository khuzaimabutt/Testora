import DemoButtons from "@/components/common/DemoButtons";

export default function AccountsOffline() {
  return (
    <div className="mt-4 flex max-w-sm flex-col items-center px-4 pb-6 text-center">
      <p className="text-sm text-gray-700">Account dashboards are currently offline. You can use demo mode instead.</p>
      <DemoButtons className="mt-3 items-center" />
    </div>
  );
}
