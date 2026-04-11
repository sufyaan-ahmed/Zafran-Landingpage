import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/magic-ui/lib/utils";

interface AnimatedGradientTextProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function AnimatedGradientText({
  children,
  className,
  ...props
}: AnimatedGradientTextProps) {
  return (
    <div
      className={cn(
        "relative mx-auto flex max-w-fit flex-row items-center justify-center rounded-full px-4 py-1.5 font-medium shadow-sm transition-shadow duration-500 ease-out overflow-hidden",
        "bg-white/5 border border-black/10 dark:border-white/10",
        "hover:shadow-[0_0_15px_rgba(212,114,10,0.3)]",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "whitespace-nowrap",
          "bg-[linear-gradient(110deg,#1E0F05,45%,#D4720A,55%,#1E0F05)] dark:bg-[linear-gradient(110deg,#FDF6EC,45%,#D4720A,55%,#FDF6EC)] bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer-slide",
        )}
      >
        {children}
      </div>
    </div>
  );
}
