import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const widthClasses = {
  md: "max-w-md",
  "3xl": "max-w-3xl",
  "6xl": "max-w-6xl",
} as const;

export function PageContainer({
  width = "6xl",
  className,
  children,
}: {
  width?: keyof typeof widthClasses;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        widthClasses[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
