import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

/** Rule ② — compact swipe affordance under horizontal carousels */
export function SwipeHint({ className = "" }: { className?: string }) {
  return (
    <div className={`swipe-hint ${className}`.trim()}>
      <ArrowLeft aria-hidden strokeWidth={1.75} />
      <span>Swipe</span>
      <ArrowRight aria-hidden strokeWidth={1.75} />
    </div>
  );
}

/** Companion click hint when a region supports both swipe and open */
export function ClickHint({ className = "" }: { className?: string }) {
  return (
    <div className={`click-hint ${className}`.trim()}>
      <Plus aria-hidden className="h-[11px] w-[11px]" strokeWidth={2.25} />
      <span>Click</span>
    </div>
  );
}
