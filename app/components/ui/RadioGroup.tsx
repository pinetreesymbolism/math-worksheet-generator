"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RadioGroupContextValue {
  name: string;
  value: string;
  onChange: (value: string) => void;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  label?: string;
  orientation?: "horizontal" | "vertical";
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ name, value, onChange, children, className, label, orientation = "horizontal" }, ref) => {
    const groupId = React.useId();

    return (
      <RadioGroupContext.Provider value={{ name, value, onChange }}>
        <div className="flex flex-col gap-2">
          {label && (
            <span id={`${groupId}-label`} className="text-sm font-medium text-slate-900">
              {label}
            </span>
          )}
          <div
            ref={ref}
            role="radiogroup"
            aria-labelledby={label ? `${groupId}-label` : undefined}
            className={cn(
              "flex gap-4",
              orientation === "vertical" && "flex-col gap-2",
              className
            )}
          >
            {children}
          </div>
        </div>
      </RadioGroupContext.Provider>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps {
  value: string;
  label: string;
  disabled?: boolean;
  className?: string;
}

const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  ({ value, label, disabled, className }, ref) => {
    const context = React.useContext(RadioGroupContext);
    const id = React.useId();

    if (!context) {
      throw new Error("RadioGroupItem must be used within a RadioGroup");
    }

    const isChecked = context.value === value;

    return (
      <div className={cn("flex items-center gap-2", className)}>
        <div className="relative flex items-center">
          <input
            type="radio"
            id={id}
            ref={ref}
            name={context.name}
            value={value}
            checked={isChecked}
            onChange={() => context.onChange(value)}
            disabled={disabled}
            className="peer sr-only"
          />
          <div
            className={cn(
              "h-5 w-5 rounded-full border border-slate-300 bg-white transition-colors",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2",
              "peer-checked:border-blue-600",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
            )}
            aria-hidden="true"
          >
            <div
              className={cn(
                "absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-blue-600 transition-transform",
                isChecked ? "scale-100" : "scale-0"
              )}
            />
          </div>
        </div>
        <label
          htmlFor={id}
          className={cn(
            "text-sm font-medium text-slate-900 cursor-pointer",
            disabled && "cursor-not-allowed opacity-50"
          )}
        >
          {label}
        </label>
      </div>
    );
  }
);
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
