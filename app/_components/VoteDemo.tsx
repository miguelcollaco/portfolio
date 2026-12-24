"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const regions = [
  { name: "Europe", ms: 42 },
  { name: "US East", ms: 98 },
  { name: "Asia-Pacific", ms: 210 },
];

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/** The monitor's majority vote for a single check, with sample latencies. */
export default function VoteDemo() {
  const [down, setDown] = useState<string[]>(["Asia-Pacific"]);
  const up = regions.filter((r) => !down.includes(r.name));
  const failed = down.length > regions.length / 2;

  return (
    <div className="self-center rounded-lg border bg-card p-5">
      <p className="text-sm text-muted-foreground">
        One check, three regions. Click a region to cut its network.
      </p>
      <div className="mt-4 space-y-2">
        {regions.map(({ name, ms }) => {
          const ok = !down.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={!ok}
              aria-label={`Cut network in ${name}`}
              onClick={() => setDown(ok ? [...down, name] : down.filter((d) => d !== name))}
              className="flex w-full items-center justify-between gap-4 rounded-md border bg-background px-4 py-3 text-left transition-colors hover:border-primary"
            >
              <span className="flex items-center gap-3 font-medium">
                <span aria-hidden className={cn("size-2.5 rounded-full", ok ? "bg-primary" : "bg-destructive")} />
                {name}
              </span>
              <span className={cn("font-mono text-sm tabular-nums", ok ? "text-muted-foreground" : "text-destructive")}>
                {ok ? `${ms} ms` : "timed out"}
              </span>
            </button>
          );
        })}
      </div>
      <div role="status" className="mt-5 border-t pt-4">
        <p className={cn("text-lg font-semibold", failed && "text-destructive")}>
          {failed ? "This check failed" : "The site is up"}
          <span className="ml-2 font-mono text-sm font-normal tabular-nums text-muted-foreground">
            {failed ? `${down.length} of 3 regions failed` : `median ${median(up.map((r) => r.ms))} ms`}
          </span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {failed
            ? "If the next run fails too, I get a message."
            : down.length
              ? "One region is having a bad day. Nobody gets woken up."
              : "Every region can reach it."}
        </p>
      </div>
    </div>
  );
}
