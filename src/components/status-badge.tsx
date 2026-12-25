import { BadgeCheck, CirclePause, CircleSlash, TriangleAlert, type LucideIcon } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import type { OfferStatus } from "@/data/schema";
import { statusLabels } from "@/lib/offer-text";

const tones: Record<OfferStatus, BadgeTone> = {
  active: "verified",
  conditional: "conditional",
  paused: "inactive",
  expired: "inactive",
};

const icons: Record<OfferStatus, LucideIcon> = {
  active: BadgeCheck,
  conditional: TriangleAlert,
  paused: CirclePause,
  expired: CircleSlash,
};

/** Offer state as text plus icon, so it never depends on colour alone. */
export function StatusBadge({ status }: { readonly status: OfferStatus }) {
  const Icon = icons[status];
  return (
    <Badge tone={tones[status]}>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {statusLabels[status]}
    </Badge>
  );
}
