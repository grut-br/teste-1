import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  size?: "sm" | "md" | "lg";
  muted?: boolean;
};

export function Text({ className, size = "md", muted = false, ...props }: TextProps) {
  return (
    <p className={cx("ds-text", `ds-text--${size}`, muted && "ds-text--muted", className)} {...props} />
  );
}
