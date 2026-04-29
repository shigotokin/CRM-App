import { contacts } from "@/lib/mock-data";
import { deals } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Star } from "lucide-react";

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR",
    notation: "compact", maximumFractionDigits: 1,
  }).format(n);

export default function LeadsPage() {
  const sorted = [...contacts].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
        <p className="text-sm text-gray-500">{contacts.length} leads scored</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((c) => {
          const contactDeals = deals.filter((d) => d.contactId === c.id);
          const totalValue   = contactDeals.reduce((a, b) => a + b.value, 0);

          return (
            <Card key={c.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                      {c.firstName[0]}{c.lastName?.[0] ?? ""}
                    </div>
                    <div>
                      <CardTitle className="text-sm">{c.firstName} {c.lastName}</CardTitle>
                      <p className="text-xs text-gray-400">{c.jobTitle} · {c.company}</p>
                    </div>
                  </div>
                  {/* Score badge */}
                  <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                    c.score >= 80 ? "bg-green-100 text-green-700" :
                    c.score >= 60 ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500"
                  }`}>
                    <Star className="w-3 h-3" />{c.score}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  {c.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {contactDeals.length} deal{contactDeals.length !== 1 ? "s" : ""}
                  </span>
                  {totalValue > 0 && (
                    <span className="font-medium text-indigo-600">{fmt(totalValue)}</span>
                  )}
                </div>
                <div className="text-xs text-gray-400">Source: {c.source}</div>
                {/* Score bar */}
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      c.score >= 80 ? "bg-green-500" :
                      c.score >= 60 ? "bg-yellow-500" : "bg-gray-400"
                    }`}
                    style={{ width: `${c.score}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
