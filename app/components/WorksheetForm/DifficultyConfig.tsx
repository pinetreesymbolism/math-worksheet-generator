"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NumberInput } from "../ui/NumberInput";
import { Toggle } from "../ui/Toggle";
import type { DifficultyConfig as DifficultyConfigType } from "@/lib/types";

export interface DifficultyConfigProps {
  value: DifficultyConfigType;
  onChange: (config: DifficultyConfigType) => void;
  numberRangeError?: string;
}

export function DifficultyConfig({ value, onChange, numberRangeError }: DifficultyConfigProps) {
  const [isOpen, setIsOpen] = React.useState(true);
  const contentId = React.useId();

  const updateNumberRange = (field: "min" | "max", newValue: number) => {
    onChange({
      ...value,
      numberRange: {
        ...value.numberRange,
        [field]: newValue,
      },
    });
  };

  const updateToggle = (field: keyof Omit<DifficultyConfigType, "numberRange">, checked: boolean) => {
    onChange({
      ...value,
      [field]: checked,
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
          Difficulty Settings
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
          {/* Number Range */}
          <div className="space-y-3">
            <span className="text-sm font-medium text-slate-700">Number Range</span>
            <div className="flex items-center gap-3">
              <NumberInput
                label="Min"
                value={value.numberRange.min}
                onChange={(v) => updateNumberRange("min", v)}
                min={0}
                max={9999}
                className="w-24"
              />
              <span className="text-slate-500 mt-6">to</span>
              <NumberInput
                label="Max"
                value={value.numberRange.max}
                onChange={(v) => updateNumberRange("max", v)}
                min={1}
                max={10000}
                error={numberRangeError}
                className="w-24"
              />
            </div>
          </div>

          {/* Constraint Toggles */}
          <div className="space-y-4">
            <span className="text-sm font-medium text-slate-700">Constraints</span>
            
            <Toggle
              label="No Carrying"
              description="Addition problems where no digit sum exceeds 9"
              checked={value.noCarrying}
              onChange={(checked) => updateToggle("noCarrying", checked)}
            />

            <Toggle
              label="No Borrowing"
              description="Subtraction problems without borrowing"
              checked={value.noBorrowing}
              onChange={(checked) => updateToggle("noBorrowing", checked)}
            />

            <Toggle
              label="Whole Numbers Only"
              description="Division results are always integers"
              checked={value.wholeNumbersOnly}
              onChange={(checked) => updateToggle("wholeNumbersOnly", checked)}
            />

            <Toggle
              label="Positive Results Only"
              description="Subtraction results are never negative"
              checked={value.positiveResultsOnly}
              onChange={(checked) => updateToggle("positiveResultsOnly", checked)}
            />

            <Toggle
              label="Multi-Step Problems"
              description="Include problems with multiple operations"
              checked={value.multiStep}
              onChange={(checked) => updateToggle("multiStep", checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
