import { CalendarCheck } from "lucide-react";
import { formatDate } from "@/lib/format";

/** Anchor 1: human-readable and machine-readable date of the last genuine verification. */
export function VerificationStamp({ verifiedAt }: { readonly verifiedAt: string }) {
  return (
    <p className="flex items-center gap-1.5 text-fluid-sm text-muted-foreground">
      <CalendarCheck aria-hidden="true" className="size-4 shrink-0" />
      <span>
        Terms and link verified{" "}
        <time dateTime={verifiedAt} className="numeric">
          {formatDate(verifiedAt)}
        </time>
      </span>
    </p>
  );
}
