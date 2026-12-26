import type { ReactNode } from "react";
import { Inbox, TriangleAlert, type LucideIcon } from "lucide-react";

type StateProps = { title: string; children?: ReactNode; action?: ReactNode; icon?: LucideIcon };

/** Shown when a list or page has loaded correctly but has nothing in it yet. */
export function EmptyState({ title, children, action, icon: Icon = Inbox }: StateProps) {
  return (
    <div className="ui-state">
      <span className="ui-state-icon"><Icon size={24} aria-hidden="true" /></span>
      <h3>{title}</h3>
      {children ? <p>{children}</p> : null}
      {action ? <div className="ui-state-action">{action}</div> : null}
    </div>
  );
}

/** Shown when something could not be loaded. Always offer a way forward in `action`. */
export function ErrorState({ title, children, action, icon: Icon = TriangleAlert }: StateProps) {
  return (
    <div className="ui-state ui-state-error" role="alert">
      <span className="ui-state-icon"><Icon size={24} aria-hidden="true" /></span>
      <h3>{title}</h3>
      {children ? <p>{children}</p> : null}
      {action ? <div className="ui-state-action">{action}</div> : null}
    </div>
  );
}

/** Placeholder cards with the same shape as the real ones, so nothing jumps when data arrives. */
export function CardGridSkeleton({ count = 3, label }: { count?: number; label: string }) {
  return (
    <div role="status">
      <span className="sr-only">{label}</span>
      <div className="ui-skeleton-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <div className="ui-card" key={i}>
            <span className="ui-skeleton" style={{ width: "62%", height: 22 }} />
            <span className="ui-skeleton" style={{ width: "38%" }} />
            <span className="ui-skeleton" />
            <span className="ui-skeleton" style={{ width: "80%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
