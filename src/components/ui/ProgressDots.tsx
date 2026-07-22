interface ProgressDotsProps {
  count: number;
  activeIndex: number;
  className?: string;
  onSelect?: (index: number) => void;
}

/** Rule ③ — warm / selected progress dots for multi-item switchers */
export function ProgressDots({
  count,
  activeIndex,
  className = "",
  onSelect,
}: ProgressDotsProps) {
  return (
    <div
      className={`progress-dots ${className}`.trim()}
      role={onSelect ? "tablist" : "presentation"}
      aria-label="Progress"
    >
      {Array.from({ length: count }, (_, i) => {
        const selected = i === activeIndex;
        const classNameDot = `dot ${selected ? "selected" : "warm"}`;

        if (onSelect) {
          return (
            <button
              key={i}
              type="button"
              aria-label={`Go to item ${i + 1}`}
              aria-current={selected ? "true" : undefined}
              className={classNameDot}
              onClick={() => onSelect(i)}
            />
          );
        }

        return (
          <span
            key={i}
            aria-current={selected ? "true" : undefined}
            className={classNameDot}
          />
        );
      })}
    </div>
  );
}
