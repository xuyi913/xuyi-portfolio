import { Plus } from "lucide-react";

interface ClickableIndicatorProps {
  /** When true, stays muted (already opened / expanded) */
  opened?: boolean;
  className?: string;
}

/**
 * Rule ① — circular “+” on clickable covers / cards.
 * Default: quiet translucent mark. Parent hover/focus → accent + glow.
 * Parent should include the `group` class (or be an `a` / `button`).
 */
export function ClickableIndicator({
  opened = false,
  className = "",
}: ClickableIndicatorProps) {
  return (
    <span
      aria-hidden
      className={`clickable-indicator ${opened ? "opened" : ""} ${className}`.trim()}
    >
      <Plus className="icon h-[13px] w-[13px]" strokeWidth={2.5} />
    </span>
  );
}
