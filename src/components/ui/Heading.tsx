import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: 1 | 2 | 3;
};

export function Heading({ className, level = 2, ...props }: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  return <Tag className={cx("ds-heading", `ds-heading--${level}`, className)} {...props} />;
}
