import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx("ds-badge", className)} {...props} />;
}
