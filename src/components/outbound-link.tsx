import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hostnameOf } from "@/lib/format";

export interface OutboundLinkProps {
  readonly href: string;
  /** Descriptive anchor text naming the destination. */
  readonly label: string;
}

/**
 * Monetized outbound anchor. Always qualified with rel="sponsored noopener",
 * always marked as external, and always printed with its destination host.
 */
export function OutboundLink({ href, label }: OutboundLinkProps) {
  return (
    <div className="flex flex-col gap-1">
      <Button asChild>
        <a href={href} rel="sponsored noopener">
          {label}
          <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
        </a>
      </Button>
      <p className="text-fluid-sm text-muted-foreground">
        External referral link to <span className="numeric">{hostnameOf(href)}</span>
      </p>
    </div>
  );
}
