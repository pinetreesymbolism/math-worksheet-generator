"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NumberInput } from "../ui/NumberInput";
import { RadioGroup, RadioGroupItem } from "../ui/RadioGroup";
import { Toggle } from "../ui/Toggle";
import type { LayoutConfig as LayoutConfigType } from "@/lib/types";

export interface LayoutConfigProps {
  value: LayoutConfigType;
  onChange: (config: LayoutConfigType) => void;
  questionCountError?: string;
}

export function LayoutConfig({ value, onChange, questionCountError }: LayoutConfigProps) {
  const [isOpen, setIsOpen] = React.useState(true);
  const contentId = React.useId();

  const updateField = <K extends keyof LayoutConfigType>(
    field: K,
    newValue: LayoutConfigType[K]
  ) => {
    onChange({
      ...value,
      [field]: newValue,
    });
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className={cn(
          "flex w-full items-center justify-between p-4 text-left",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        )}
      >
        <span className="text-sm font-semibold text-slate-900">
          Layout Options
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-slate-500 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <div
        id={contentId}
        className={cn(
          "overflow-hidden transition-all",
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="space-y-5 border-t border-slate-200 p-4">
          {/* Question Count */}
          <NumberInput
            label="Number of Questions"
            value={value.questionCount}
            onChange={(v) => updateField("questionCount", v)}
            min={5}
            max={50}
            error={questionCountError}
          />

          {/* Columns */}
          <RadioGroup
            name="columns"
            label="Columns"
            value={String(value.columns)}
            onChange={(v) => updateField("columns", parseInt(v, 10) as 1 | 2)}
          >
            <RadioGroupItem value="1" label="1 Column" />
            <RadioGroupItem value="2" label="2 Columns" />
          </RadioGroup>

          {/* Spacing */}
          <RadioGroup
            name="spacing"
            label="Spacing"
            value={value.spacing}
            onChange={(v) => updateField("spacing", v as "small" | "medium" | "large")}
          >
            <RadioGroupItem value="small" label="Small" />
            <RadioGroupItem value="medium" label="Medium" />
            <RadioGroupItem value="large" label="Large" />
          </RadioGroup>

          {/* Header Options */}
          <div className="space-y-4 pt-2">
            <span className="text-sm font-medium text-slate-700">Header Options</span>
            
            <Toggle
              label="Include Name/Date Fields"
              description="Add fields for student name and date"
              checked={value.includeNameDate}
              onChange={(checked) => updateField("includeNameDate", checked)}
            />

            <Toggle
              label="Include Answer Key"
              description="Generate answer key on a separate page"
              checked={value.includeAnswerKey}
              onChange={(checked) => updateField("includeAnswerKey", checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
