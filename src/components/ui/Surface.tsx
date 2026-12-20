import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

type SurfaceProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "section" | "figure";
  tone?: "default" | "raised" | "accent";
};

export function Surface({ as = "div", className, tone = "default", ...props }: SurfaceProps) {
  const Tag = as;
  return <Tag className={cx("ds-surface", `ds-surface--${tone}`, className)} {...props} />;
}
