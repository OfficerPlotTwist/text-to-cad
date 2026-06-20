import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Eye, EyeOff, Focus } from "lucide-react";

function rowHidden(row, hiddenSet) {
  return row.partIds.length > 0 && row.partIds.every((id) => hiddenSet.has(id));
}

function TabButton({ active, label, count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`h-7 rounded-md px-2.5 text-xs font-normal transition-colors ${
        active
          ? "bg-sidebar-accent text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
      <span className="ml-1.5 text-[10px] text-muted-foreground">{count}</span>
    </button>
  );
}

export function FeatureLegendPanel({
  rows = [],
  hiddenPartIds = [],
  isolatedFeatureId = null,
  activeTab = "positive",
  onSelectTab,
  onToggleHide,
  onIsolate,
  onExitIsolate,
  onReset,
}) {
  if (!rows.length) return null;
  const hiddenSet = new Set(hiddenPartIds);
  const positiveRows = rows.filter((r) => r.kind !== "cut");
  const negativeRows = rows.filter((r) => r.kind === "cut");
  const visibleRows = activeTab === "negative" ? negativeRows : positiveRows;

  return (
    <aside
      className="cad-glass-surface pointer-events-auto absolute inset-x-0 bottom-0 z-20 border-t border-sidebar-border"
      aria-label="Feature legend"
    >
      <div className="flex items-center justify-between px-2 py-1.5">
        {/* Two sections: positive (additive) and negative (cut) features. The
            active tab controls whether the cut geometry is shown. */}
        <div className="flex items-center gap-1" role="tablist" aria-label="Feature type">
          <TabButton
            active={activeTab !== "negative"}
            label="Positive"
            count={positiveRows.length}
            onClick={() => onSelectTab?.("positive")}
          />
          <TabButton
            active={activeTab === "negative"}
            label="Negative"
            count={negativeRows.length}
            onClick={() => onSelectTab?.("negative")}
          />
        </div>
        <Button
          variant="ghost"
          className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>
      <ScrollArea className="max-h-40">
        <ul className="px-2 pb-2">
          {visibleRows.length === 0 ? (
            <li className="px-1 py-1 text-[11px] text-muted-foreground">
              No {activeTab === "negative" ? "negative" : "positive"} features
            </li>
          ) : (
            visibleRows.map((row) => {
              const hidden = rowHidden(row, hiddenSet);
              const isolated = isolatedFeatureId === row.id;
              return (
                <li
                  key={row.id}
                  className="flex h-7 min-w-0 items-center gap-2 px-1 text-xs font-normal"
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-sm border border-black/20"
                    style={{ backgroundColor: row.color || "transparent" }}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1 truncate" title={row.label}>{row.label}</span>
                  <Badge
                    variant={row.kind === "cut" ? "outline" : "secondary"}
                    className="h-4 px-1 text-[10px] font-normal"
                  >
                    {row.kind}
                  </Badge>
                  <Button
                    variant="ghost"
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                    aria-label={hidden ? `Show ${row.label}` : `Hide ${row.label}`}
                    onClick={() => onToggleHide(row.partIds)}
                    disabled={!row.partIds.length}
                  >
                    {hidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </Button>
                  <Button
                    variant="ghost"
                    className={`h-6 w-6 p-0 ${isolated ? "text-foreground" : "text-muted-foreground"} hover:text-foreground`}
                    aria-label={isolated ? `Exit isolate ${row.label}` : `Isolate ${row.label}`}
                    onClick={() => (isolated ? onExitIsolate() : onIsolate(row.id, row.partIds))}
                    disabled={!row.partIds.length}
                  >
                    <Focus className="h-3.5 w-3.5" />
                  </Button>
                </li>
              );
            })
          )}
        </ul>
      </ScrollArea>
    </aside>
  );
}
