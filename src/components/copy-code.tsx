import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard, type CopyStatus } from "@/hooks/use-copy-to-clipboard";

const buttonLabels: Record<CopyStatus, string> = {
  idle: "Copy code",
  copied: "Copied",
  failed: "Copy failed",
};

const announcements: Record<CopyStatus, string> = {
  idle: "",
  copied: "Code copied to your clipboard.",
  failed: "Copying was blocked by the browser. Select the code and copy it manually.",
};

/** The referral code, always printed in full, with one-click copy and visible confirmation. */
export function CopyCode({ code }: { readonly code: string }) {
  const { status, copy } = useCopyToClipboard();
  const Icon = status === "copied" ? Check : Copy;

  return (
    <div className="flex flex-col gap-1">
      <p className="text-fluid-sm font-medium text-muted-foreground">Referral code</p>
      <div className="flex flex-wrap items-stretch gap-2">
        <code className="numeric touch-target inline-flex select-all items-center rounded-control border border-dashed border-border-strong bg-surface-muted px-3 text-fluid-base font-semibold">
          {code}
        </code>
        <Button type="button" variant="secondary" onClick={() => void copy(code)}>
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          {buttonLabels[status]}
        </Button>
      </div>
      <p aria-live="polite" className="min-h-[1.5em] text-fluid-sm text-foreground">
        {announcements[status]}
      </p>
    </div>
  );
}
