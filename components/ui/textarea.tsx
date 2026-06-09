import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full resize-none bg-transparent text-base leading-7 text-white outline-none placeholder:text-neutral-500 focus-visible:outline-none",
        className
      )}
      {...props}
    />
  );
}
