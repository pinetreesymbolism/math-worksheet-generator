"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { MathEngine } from "@/lib/math-engine";
import type { WorksheetConfig } from "@/lib/types";
import type { MathProblem } from "@/lib/math-engine/types";

export interface PreviewPanelProps {
  config: WorksheetConfig;
}

const PREVIEW_COUNT = 4;

export function PreviewPanel({ config }: PreviewPanelProps) {
  const [problems, setProblems] = React.useState<MathProblem[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  // Generate preview problems when config changes
  React.useEffect(() => {
    if (config.operations.length === 0) {
      setProblems([]);
      setError("Select at least one operation to see preview");
      return;
    }

    try {
      const engine = new MathEngine();
      const previewConfig: WorksheetConfig = {
        ...config,
        layout: {
          ...config.layout,
          questionCount: PREVIEW_COUNT,
        },
      };
      const generatedProblems = engine.generateWorksheet(previewConfig);
      setProblems(generatedProblems);
      setError(null);
    } catch (err) {
      setProblems([]);
      setError(err instanceof Error ? err.message : "Failed to generate preview");
    }
  }, [config]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Preview</CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <p className="text-sm text-slate-500 italic">{error}</p>
        ) : (
          <div
            className={cn(
              "grid gap-3",
              config.layout.columns === 2 ? "grid-cols-2" : "grid-cols-1"
            )}
          >
            {problems.map((problem) => (
              <div
                key={problem.id}
                className={cn(
                  "rounded-md bg-slate-50 p-3 font-mono text-lg text-slate-900",
                  config.layout.spacing === "small" && "py-2 text-base",
                  config.layout.spacing === "large" && "py-4 text-xl"
                )}
              >
                {problem.displayString}
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-xs text-slate-400">
          Sample of {PREVIEW_COUNT} problems based on current settings
        </p>
      </CardContent>
    </Card>
  );
}
