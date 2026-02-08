export default function Input({ style = {}, ...rest }) {
  return (
    <input
      className="inp"
      style={{
        width: "100%",
        padding: "10px 14px",
        border: "1.5px solid var(--s200)",
        borderRadius: 9,
        fontSize: 13.5,
        color: "var(--s800)",
        background: "#fff",
        outline: "none",
        fontFamily: "var(--font)",
        transition: "all .2s",
        ...style
      }}
      {...rest}
    />
  );
}
