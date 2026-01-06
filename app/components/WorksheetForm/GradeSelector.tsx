"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { GRADE_PRESETS } from "@/lib/grade-presets";
import type { GradeLevel } from "@/lib/types";

export interface GradeSelectorProps {
  value: GradeLevel;
  onChange: (grade: GradeLevel) => void;
}

const GRADE_ORDER: GradeLevel[] = [
  "pre-k",
  "kindergarten",
  "grade-1",
  "grade-2",
  "grade-3",
  "grade-4",
  "custom",
];

export function GradeSelector({ value, onChange }: GradeSelectorProps) {
  const groupId = React.useId();
  const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  // Handle keyboard navigation within the radio group
  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    let nextIndex: number | null = null;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        nextIndex = (currentIndex + 1) % GRADE_ORDER.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        nextIndex = (currentIndex - 1 + GRADE_ORDER.length) % GRADE_ORDER.length;
        break;
      case "Home":
        e.preventDefault();
        nextIndex = 0;
        break;
      case "End":
        e.preventDefault();
        nextIndex = GRADE_ORDER.length - 1;
        break;
    }

    if (nextIndex !== null) {
      const nextGrade = GRADE_ORDER[nextIndex];
      onChange(nextGrade);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <span
        id={`${groupId}-label`}
        className="text-sm font-medium text-slate-900"
      >
        Grade Level
      </span>
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        className="flex flex-wrap gap-2"
      >
        {GRADE_ORDER.map((grade, index) => {
          const preset = GRADE_PRESETS[grade];
          const isSelected = value === grade;

          return (
            <button
              key={grade}
              ref={(el) => { buttonRefs.current[index] = el; }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(grade)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
                isSelected
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              {preset.displayName}
            </button>
          );
        })}
      </div>
    </div>
  );
}
