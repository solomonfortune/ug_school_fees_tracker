export default function Badge({ type = "green", children }) {
  const typeStyles = {
    green: {
      background: "var(--g100)",
      color: "var(--g800)"
    },
    red: {
      background: "var(--r100)",
      color: "var(--r500)"
    },
    blue: {
      background: "var(--b100)",
      color: "var(--b500)"
    }
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 9px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        ...typeStyles[type]
      }}
    >
      {children}
    </span>
  );
}
