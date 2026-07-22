"use client";

import { useState, type ReactNode, type MouseEvent } from "react";

type CapsulePillProps = {
  children: ReactNode;
  className?: string;
  /** Controlled selected; omit for self-managed toggle / click-select */
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  href?: string;
  download?: string | boolean;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  "aria-label"?: string;
};

/**
 * Clickable pill — 3-tier: gray border → hover #999 → selected accent + glow.
 * Do not use on SiteNav.
 */
export function CapsulePill({
  children,
  className = "",
  selected: selectedProp,
  onSelectedChange,
  href,
  download,
  target,
  rel,
  type = "button",
  onClick,
  "aria-label": ariaLabel,
}: CapsulePillProps) {
  const [localSelected, setLocalSelected] = useState(false);
  const controlled = selectedProp !== undefined;
  const selected = controlled ? Boolean(selectedProp) : localSelected;

  const classes =
    `capsule-pill selectable-item ${selected ? "selected" : "unselected"} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={classes}
        onClick={(e) => {
          if (!controlled) setLocalSelected(true);
          onSelectedChange?.(true);
          onClick?.(e);
        }}
        onBlur={() => {
          if (!controlled) setLocalSelected(false);
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-pressed={selected}
      className={classes}
      onClick={(e) => {
        const next = !selected;
        if (!controlled) setLocalSelected(next);
        onSelectedChange?.(next);
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
