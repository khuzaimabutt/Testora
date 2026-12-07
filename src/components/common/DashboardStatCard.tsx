import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DollarSign } from "lucide-react";
import CountUp from "@/components/motion/CountUp";

interface CardItem {
  text: string;
  amount: string;
  percentage: string;
  icon: React.ReactNode;
}

export default function DashboardStatCard({
    text,
    amount,
    percentage,
    icon,
  }: CardItem) {
  return (
    <Card className="rounded-none border-x-0 border-b-0 border-t-2 border-ink shadow-none">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{text}</CardTitle>
        <div >
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="display text-4xl text-ink">
          <CountUp value={amount} />
        </div>
        <p className="text-xs text-muted-foreground">{percentage}</p>
      </CardContent>
    </Card>
  );
}
