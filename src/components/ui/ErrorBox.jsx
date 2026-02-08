import { AlertCircle } from "lucide-react";

export default function ErrorBox({ children }) {
  return (
    <div
      style={{
        background: "var(--r50)",
        border: "1px solid var(--r100)",
        color: "var(--r500)",
        borderRadius: 9,
        padding: "10px 14px",
        fontSize: 12.5,
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 16,
        lineHeight: 1.4
      }}
    >
      <AlertCircle size={15} style={{ flexShrink: 0 }} />
      {children}
    </div>
  );
}
