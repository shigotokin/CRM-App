import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
}

export function StatCard({ label, value, change, positive }: StatCardProps) {
  return (
    <Card>
      <CardContent className="pt-5 pb-4">
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-900 truncate">{value}</p>
        {change && (
          <p className={`text-xs mt-1 ${positive ? "text-green-600" : "text-indigo-600"}`}>
            {change} from last month
          </p>
        )}
      </CardContent>
    </Card>
  );
}
