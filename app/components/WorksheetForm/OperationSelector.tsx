"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Operation } from "@/lib/types";

export interface OperationSelectorProps {
  value: Operation[];
  onChange: (operations: Operation[]) => void;
  error?: string;
}

const OPERATIONS: { value: Operation; label: string; symbol: string }[] = [
  { value: "addition", label: "Addition", symbol: "+" },
  { value: "subtraction", label: "Subtraction", symbol: "−" },
  { value: "multiplication", label: "Multiplication", symbol: "×" },
  { value: "division", label: "Division", symbol: "÷" },
];

export function OperationSelector({ value, onChange, error }: OperationSelectorProps) {
  const groupId = React.useId();
  const errorId = error ? `${groupId}-error` : undefined;

  const handleToggle = (operation: Operation) => {
    if (value.includes(operation)) {
      onChange(value.filter((op) => op !== operation));
    } else {
      onChange([...value, operation]);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <span
        id={`${groupId}-label`}
        className="text-sm font-medium text-slate-900"
      >
        Operations
      </span>
      <div
        role="group"
        aria-labelledby={`${groupId}-label`}
        aria-describedby={errorId}
        className="flex flex-wrap gap-3"
      >
        {OPERATIONS.map((operation) => {
          const isSelected = value.includes(operation.value);
          const checkboxId = `${groupId}-${operation.value}`;

          return (
            <div key={operation.value} className="flex items-center gap-2">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  id={checkboxId}
                  checked={isSelected}
                  onChange={() => handleToggle(operation.value)}
                  className="peer sr-only"
                />
                <div
                  className={cn(
                    "h-5 w-5 shrink-0 rounded border transition-colors cursor-pointer",
                    "peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2",
                    isSelected
                      ? "border-blue-600 bg-blue-600"
                      : "border-slate-300 bg-white"
                  )}
                  aria-hidden="true"
                >
                  {isSelected && (
                    <svg
                      className="h-full w-full text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              </div>
              <label
                htmlFor={checkboxId}
                className="flex items-center gap-1.5 text-sm font-medium text-slate-900 cursor-pointer"
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded text-xs font-bold",
                    isSelected
                      ? "bg-blue-100 text-blue-700"
                      : "bg-slate-100 text-slate-600"
                  )}
                >
                  {operation.symbol}
                </span>
                {operation.label}
              </label>
            </div>
          );
        })}
      </div>
      {error && (
        <p
          id={errorId}
          className="text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
