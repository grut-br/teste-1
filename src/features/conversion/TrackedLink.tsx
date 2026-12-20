"use client";

import type { AnchorHTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics/events";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: AnalyticsEventName;
  eventProperties?: Record<string, string | number | boolean>;
};

export function TrackedLink({ event, eventProperties, className, onClick, ...props }: TrackedLinkProps) {
  return <a
    {...props}
    className={cx("ds-link", className)}
    onClick={(clickEvent) => {
      trackEvent(event, eventProperties);
      onClick?.(clickEvent);
    }}
  />;
}
