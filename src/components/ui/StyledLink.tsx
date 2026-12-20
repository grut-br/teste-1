import type { AnchorHTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

export function StyledLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cx("ds-link", className)} {...props} />;
}
