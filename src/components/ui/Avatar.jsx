export default function Avatar({ size = 34, letter }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg,var(--g200),var(--g300))",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.36,
        fontWeight: 700,
        color: "var(--g800)",
        flexShrink: 0
      }}
    >
      {letter}
    </div>
  );
}
