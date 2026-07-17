"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PortfolioFilterBar({
  industries,
  active,
  onChange,
}: {
  industries: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  const options = ["All", ...industries];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          size="sm"
          variant={active === option ? "default" : "outline"}
          className={cn("rounded-full")}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}
