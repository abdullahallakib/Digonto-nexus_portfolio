"use client";
import { Button } from "@/components/ui/button";

export function JobFilterBar({
  departments,
  active,
  onChange,
}: {
  departments: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  const options = ["All", ...departments];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button key={option} size="sm" variant={active === option ? "default" : "outline"} className="rounded-full" onClick={() => onChange(option)}>
          {option}
        </Button>
      ))}
    </div>
  );
}
