import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet";
  size?: "sm" | "md" | "lg";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return <button className={cx("ds-button", `ds-button--${variant}`, `ds-button--${size}`, className)} {...props} />;
}
