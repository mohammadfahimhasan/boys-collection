import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        "flex min-h-16 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-amber-500 disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };