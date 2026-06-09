import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "secondary";
};

const variants = {
  default:
    "bg-emerald-300 text-neutral-950 hover:bg-emerald-200 disabled:bg-neutral-700 disabled:text-neutral-400",
  ghost: "bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white",
  secondary:
    "border border-white/10 bg-white/[0.03] text-neutral-300 hover:border-emerald-300/60 hover:bg-emerald-300/10",
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
