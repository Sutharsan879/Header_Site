"use client";

import { useEffect, useState } from "react";
import { applyUiStyle, UI_STYLES, type UiStyle } from "@/lib/ui-style";

type UiStylePickerProps = {
  compact?: boolean;
};

export default function UiStylePicker({ compact = false }: UiStylePickerProps) {
  const [style, setStyle] = useState<UiStyle>("studio");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      (document.documentElement.getAttribute("data-ui") as UiStyle) || "studio";
    setStyle(current);
    setMounted(true);
  }, []);

  const select = (next: UiStyle) => {
    applyUiStyle(next);
    setStyle(next);
  };

  if (!mounted) {
    return <div className={`ui-style-picker ${compact ? "is-compact" : ""}`} aria-hidden />;
  }

  return (
    <div
      className={`ui-style-picker ${compact ? "is-compact" : ""}`}
      role="group"
      aria-label="Visual style"
    >
      {!compact && <span className="ui-style-picker-label">Style</span>}
      <div className="ui-style-options">
        {UI_STYLES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`ui-style-btn ${style === item.id ? "is-active" : ""}`}
            onClick={() => select(item.id)}
            aria-pressed={style === item.id}
            title={item.hint}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
