import { Mail } from "lucide-react";

export default function InfoBox({ children, icon: Icon = Mail }) {
  return (
    <div
      style={{
        background: "var(--b50)",
        border: "1px solid var(--b100)",
        color: "#1d4ed8",
        borderRadius: 9,
        padding: "11px 15px",
        fontSize: 12.5,
        display: "flex",
        alignItems: "center",
        gap: 9,
        marginBottom: 18,
        lineHeight: 1.45
      }}
    >
      <Icon size={16} style={{ flexShrink: 0 }} />
      <span>{children}</span>
    </div>
  );
}
