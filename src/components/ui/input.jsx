import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-gray-300 bg-transparent px-3 py-1 text-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-amber-500 disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };