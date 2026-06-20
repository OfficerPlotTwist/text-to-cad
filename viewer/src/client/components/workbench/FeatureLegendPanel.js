import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Eye, EyeOff, Focus } from "lucide-react";

function rowHidden(row, hiddenSet) {
  return row.partIds.length > 0 && row.partIds.every((id) => hiddenSet.has(id));
}

export function FeatureLegendPanel({
  rows = [],
  hiddenPartIds = [],
  isolatedFeatureId = null,
  ghostOn = false,
  onToggleHide,
  onIsolate,
  onExitIsolate,
  onToggleGhost,
  onReset,
}) {
  if (!rows.length) return null;
  const hiddenSet = new Set(hiddenPartIds);

  return (
    <aside
      className="cad-glass-surface pointer-events-auto absolute inset-x-0 bottom-0 z-20 border-t border-sidebar-border"
      aria-label="Feature legend"
    >
      <div className="flex items-center justify-between px-3 py-1.5">
        <span className="text-xs font-medium text-sidebar-foreground/90">Features</span>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Switch checked={ghostOn} onCheckedChange={onToggleGhost} aria-label="Ghost cutters" />
            Ghost cutters
          </label>
          <Button
            variant="ghost"
            className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground"
            onClick={onReset}
          >
            Reset
          </Button>
        </div>
      </div>
      <ScrollArea className="max-h-40">
        <ul className="px-2 pb-2">
          {rows.map((row) => {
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
          })}
        </ul>
      </ScrollArea>
    </aside>
  );
}
