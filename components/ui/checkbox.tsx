import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export function Checkbox({ className, ...props }: Readonly<CheckboxProps>) {
  return (
    <input
      className={cn("size-4 rounded border-white/20 accent-emerald-300", className)}
      type="checkbox"
      {...props}
    />
  );
}
