import { useState, useEffect } from "react";
import { CheckCircle, Mail, AlertCircle, X } from "lucide-react";

export default function Toast({ msg, type = "error", onClose }) {
  const duration = type === "info" ? 15000 : 3200;

  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const Icon =
    type === "success" ? CheckCircle : type === "info" ? Mail : AlertCircle;
  const bg =
    type === "success"
      ? "var(--g800)"
      : type === "info"
        ? "var(--b500)"
        : "var(--r500)";

  return (
    <div
      className="toast-a"
      onClick={onClose}
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        background: bg,
        color: "#fff",
        padding: "13px 18px",
        borderRadius: 12,
        fontSize: 13,
        fontWeight: 500,
        display: "flex",
        alignItems: "center",
        gap: 10,
        zIndex: 2000,
        boxShadow: "0 8px 28px rgba(0,0,0,.22)",
        maxWidth: 360,
        cursor: "pointer",
        border: "1px solid rgba(255,255,255,.12)"
      }}
    >
      <Icon size={17} style={{ flexShrink: 0 }} />
      <span style={{ flex: 1, lineHeight: 1.4 }}>{msg}</span>
      <X size={14} style={{ flexShrink: 0, opacity: 0.6 }} />
    </div>
  );
}
