export default function Label({ children, style = {} }) {
  return (
    <label
      style={{
        display: "block",
        fontSize: 12.5,
        fontWeight: 600,
        color: "var(--s600)",
        marginBottom: 6,
        letterSpacing: 0.2,
        ...style
      }}
    >
      {children}
    </label>
  );
}
