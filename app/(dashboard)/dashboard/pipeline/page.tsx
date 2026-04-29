"use client";

import { useState } from "react";
import { deals as initialDeals, stages, type Deal } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, GripVertical } from "lucide-react";

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR",
    notation: "compact", maximumFractionDigits: 1,
  }).format(n);

export default function PipelinePage() {
  const [deals, setDeals] = useState(initialDeals);
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);

  function onDragStart(dealId: string) {
    setDragging(dealId);
  }

  function onDrop(stageId: string) {
    if (!dragging) return;
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dragging
          ? { ...d, stageId, stageName: stages.find((s) => s.id === stageId)!.name }
          : d
      )
    );
    setDragging(null);
    setDragOver(null);
  }

  const totalValue = deals.filter((d) => d.status === "OPEN")
    .reduce((a, b) => a + b.value, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pipeline</h1>
          <p className="text-sm text-gray-500">
            {deals.filter((d) => d.status === "OPEN").length} open deals ·{" "}
            <span className="font-medium text-indigo-600">{fmt(totalValue)}</span>
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Deal
        </Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageDeals = deals.filter(
            (d) => d.stageId === stage.id && d.status === "OPEN"
          );
          const stageValue = stageDeals.reduce((a, b) => a + b.value, 0);

          return (
            <div
              key={stage.id}
              className={`flex-shrink-0 w-64 rounded-xl border bg-gray-50 flex flex-col transition-colors ${
                dragOver === stage.id ? "border-indigo-400 bg-indigo-50" : "border-gray-200"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(stage.id); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => onDrop(stage.id)}
            >
              {/* Column header */}
              <div className="px-3 py-3 border-b border-gray-200">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: stage.color }}
                    />
                    <span className="text-sm font-semibold text-gray-700">{stage.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">{stageDeals.length}</Badge>
                </div>
                <p className="text-xs text-gray-400 ml-4">{fmt(stageValue)}</p>
              </div>

              {/* Cards */}
              <div className="flex-1 p-2 space-y-2 min-h-[200px]">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={() => onDragStart(deal.id)}
                    className={`bg-white rounded-lg border border-gray-200 p-3 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-shadow ${
                      dragging === deal.id ? "opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1 mb-2">
                      <p className="text-sm font-medium text-gray-800 leading-tight">{deal.title}</p>
                      <GripVertical className="w-3 h-3 text-gray-300 flex-shrink-0 mt-0.5" />
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{deal.contactName}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-900">{fmt(deal.value)}</span>
                      <span className="text-xs text-gray-400">{deal.probability}%</span>
                    </div>
                    <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${deal.probability}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Close: {deal.closeDate}</p>
                  </div>
                ))}
                {stageDeals.length === 0 && (
                  <div className="flex items-center justify-center h-20 text-xs text-gray-300 border-2 border-dashed border-gray-200 rounded-lg">
                    Drop here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
