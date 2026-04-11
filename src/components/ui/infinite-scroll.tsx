import React from "react";
import { cn } from "@/magic-ui/lib/utils";

interface InfiniteScrollProps {
  items: React.ReactNode[];
  direction?: "left" | "right";
  speed?: "slow" | "normal" | "fast";
  pauseOnHover?: boolean;
  gap?: number;
  className?: string;
}

const speedMap = {
  slow: "60s",
  normal: "40s",
  fast: "22s",
};

export function InfiniteScroll({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = false,
  gap = 16,
  className,
}: InfiniteScrollProps) {
  const duration = speedMap[speed];
  const animClass =
    direction === "left" ? "animate-infinite-scroll" : "animate-infinite-scroll-reverse";

  return (
    <div
      className={cn("relative overflow-hidden group/scroll", className)}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, white 6%, white 94%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, white 6%, white 94%, transparent 100%)",
      }}
    >
      <div
        className={cn(
          "flex w-max",
          animClass,
          pauseOnHover && "group-hover/scroll:[animation-play-state:paused]"
        )}
        style={
          {
            gap: `${gap}px`,
            "--scroll-duration": duration,
          } as React.CSSProperties
        }
      >
        {items.map((item, i) => (
          <React.Fragment key={`a-${i}`}>{item}</React.Fragment>
        ))}
        {items.map((item, i) => (
          <React.Fragment key={`b-${i}`}>{item}</React.Fragment>
        ))}
      </div>
    </div>
  );
}
