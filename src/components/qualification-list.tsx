import {
  Clock,
  CreditCard,
  Globe,
  Info,
  Landmark,
  ShieldCheck,
  ShoppingCart,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import type { Offer, QualificationKind } from "@/data/schema";

const icons: Record<QualificationKind, LucideIcon> = {
  "new-account": UserPlus,
  region: Globe,
  "minimum-deposit": Landmark,
  "minimum-spend": ShoppingCart,
  "identity-verification": ShieldCheck,
  "expiration-window": Clock,
  "payment-method": CreditCard,
  other: Info,
};

export interface QualificationListProps {
  readonly items: Offer["qualifications"];
  /** Print each requirement's explanation under its label (offer pages). */
  readonly detailed: boolean;
}

/** Anchor 3: prerequisites the user can scan before clicking anything. */
export function QualificationList({ items, detailed }: QualificationListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => {
        const Icon = icons[item.kind];
        return (
          <li key={item.label} className="flex gap-2 text-fluid-sm">
            <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>
              <span className="font-medium">{item.label}</span>
              {detailed && item.detail !== null ? (
                <span className="block text-muted-foreground">{item.detail}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
