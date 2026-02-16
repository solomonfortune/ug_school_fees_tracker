import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function Select({ value, onChange, options = [], placeholder, disabled, style = {}, width }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const listRef = useRef(null);

  // options can be: ["val1","val2"] or [{value:"v",label:"l"}]
  const normalizedOptions = options.map(o =>
    typeof o === "string" ? { value: o, label: o } : o
  );

  const selected = normalizedOptions.find(o => o.value === value);
  const displayLabel = selected ? selected.label : (placeholder || "Select...");

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Scroll to selected item when opened
  useEffect(() => {
    if (open && listRef.current && value) {
      const active = listRef.current.querySelector('[data-active="true"]');
      if (active) active.scrollIntoView({ block: "nearest" });
    }
  }, [open, value]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(!open); }
    if (e.key === "Escape") setOpen(false);
    if (e.key === "ArrowDown" && open) {
      e.preventDefault();
      const idx = normalizedOptions.findIndex(o => o.value === value);
      const next = normalizedOptions[idx + 1];
      if (next) onChange?.({ target: { value: next.value } });
    }
    if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      const idx = normalizedOptions.findIndex(o => o.value === value);
      const prev = normalizedOptions[idx - 1];
      if (prev) onChange?.({ target: { value: prev.value } });
    }
  };

  return (
    <div ref={ref} className="custom-select-root" style={{ position: "relative", width: width || "100%", ...style }}>
      {/* Trigger */}
      <button
        type="button"
        className={`custom-select-trigger ${open ? "open" : ""} ${disabled ? "disabled" : ""}`}
        onClick={() => !disabled && setOpen(!open)}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={`custom-select-label ${!selected ? "placeholder" : ""}`}>
          {displayLabel}
        </span>
        <ChevronDown
          size={15}
          className={`custom-select-chevron ${open ? "flipped" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="custom-select-dropdown" role="listbox" ref={listRef}>
          {normalizedOptions.map((opt) => {
            const isActive = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isActive}
                data-active={isActive}
                className={`custom-select-option ${isActive ? "active" : ""}`}
                onClick={() => {
                  onChange?.({ target: { value: opt.value } });
                  setOpen(false);
                }}
              >
                <span className="custom-select-option-text">{opt.label}</span>
                {isActive && (
                  <Check size={14} className="custom-select-check" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
