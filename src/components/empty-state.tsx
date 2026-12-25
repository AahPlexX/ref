import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

export interface EmptyStateProps {
  readonly title: string;
  readonly description: string;
  /** Follow-up actions (links or buttons); pass null when there are none. */
  readonly children: ReactNode;
}

/** Shown wherever a list has nothing to show, so an empty dataset still reads as intentional. */
export function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-fluid-xs rounded-card border border-dashed border-border-strong bg-surface p-fluid-md">
      <Inbox aria-hidden="true" className="size-6 shrink-0 text-muted-foreground" />
      <p className="text-fluid-lg font-semibold">{title}</p>
      <p className="max-w-measure text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}
