import { deals, contacts, tasks, revenueByMonth } from "@/lib/mock-data";
import { StatCard } from "@/components/ui/stat-card";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function DashboardPage() {
  const openDeals = deals.filter((d) => d.status === "OPEN");
  const wonDeals  = deals.filter((d) => d.status === "WON");
  const pendingTasks = tasks.filter((t) => t.status === "TODO");
  const pipelineValue = openDeals.reduce((a, b) => a + b.value, 0);
  const wonValue      = wonDeals.reduce((a, b) => a + b.value, 0);

  const recentDeals = [...deals]
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Selamat datang kembali, Eko!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Contacts"   value={contacts.length}    change="+12%" />
        <StatCard label="Open Deals"       value={openDeals.length}   change="+3"   />
        <StatCard label="Pipeline Value"   value={fmt(pipelineValue)} change="+18%" />
        <StatCard label="Won This Month"   value={fmt(wonValue)}      change="+200%" positive />
      </div>

      {/* Chart + Recent Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={revenueByMonth} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pending Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingTasks.slice(0, 6).map((t) => (
              <div key={t.id} className="flex items-start gap-2">
                <span
                  className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                    t.priority === "URGENT" ? "bg-red-500" :
                    t.priority === "HIGH"   ? "bg-orange-500" :
                    t.priority === "MEDIUM" ? "bg-yellow-500" : "bg-gray-400"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{t.title}</p>
                  <p className="text-xs text-gray-400">{t.dueDate} · {t.contactName}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Deals */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Top Deals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentDeals.map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{d.title}</p>
                  <p className="text-xs text-gray-400">{d.contactName}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <Badge variant={d.status === "WON" ? "default" : "secondary"}>
                    {d.stageName}
                  </Badge>
                  <span className="text-sm font-semibold text-gray-800 w-36 text-right">
                    {fmt(d.value)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
