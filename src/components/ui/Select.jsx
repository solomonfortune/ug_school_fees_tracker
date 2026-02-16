import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Check } from "lucide-react";

export default function Select({ value, onChange, options = [], placeholder, disabled, style = {}, width }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);

  const normalizedOptions = options.map(o =>
    typeof o === "string" ? { value: o, label: o } : o
  );

  const selected = normalizedOptions.find(o => o.value === value);
  const displayLabel = selected ? selected.label : (placeholder || "Select...");

  // Calculate position of dropdown relative to viewport
  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const dropdownHeight = Math.min(normalizedOptions.length * 40 + 12, 268);
    const openAbove = spaceBelow < dropdownHeight && rect.top > dropdownHeight;

    setPos({
      top: openAbove ? rect.top - dropdownHeight - 6 : rect.bottom + 6,
      left: rect.left,
      width: rect.width,
      openAbove,
    });
  }, [normalizedOptions.length]);

  // Open handler
  const handleOpen = () => {
    if (disabled) return;
    updatePosition();
    setOpen(prev => !prev);
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (
        triggerRef.current && !triggerRef.current.contains(e.target) &&
        dropdownRef.current && !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Update position on scroll/resize while open
  useEffect(() => {
    if (!open) return;
    const handler = () => updatePosition();
    window.addEventListener("scroll", handler, true);
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler, true);
      window.removeEventListener("resize", handler);
    };
  }, [open, updatePosition]);

  // Scroll to selected item when opened
  useEffect(() => {
    if (open && dropdownRef.current && value) {
      const active = dropdownRef.current.querySelector('[data-active="true"]');
      if (active) active.scrollIntoView({ block: "nearest" });
    }
  }, [open, value]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleOpen(); }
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
    <div className="custom-select-root" style={{ position: "relative", width: width || "100%", ...style }}>
      {/* Trigger */}
      <button
        ref={triggerRef}
        type="button"
        className={`custom-select-trigger ${open ? "open" : ""} ${disabled ? "disabled" : ""}`}
        onClick={handleOpen}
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

      {/* Dropdown via portal — renders at body level so no overflow clipping */}
      {open && createPortal(
        <div
          ref={dropdownRef}
          className={`custom-select-dropdown ${pos.openAbove ? "above" : ""}`}
          role="listbox"
          style={{
            position: "fixed",
            top: pos.top,
            left: pos.left,
            width: pos.width,
          }}
        >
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
        </div>,
        document.body
      )}
    </div>
  );
}
