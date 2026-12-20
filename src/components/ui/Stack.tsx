import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

type StackProps = HTMLAttributes<HTMLDivElement> & {
  gap?: "sm" | "md" | "lg";
};

export function Stack({ className, gap = "md", ...props }: StackProps) {
  return <div className={cx("ds-stack", `ds-stack--${gap}`, className)} {...props} />;
}
