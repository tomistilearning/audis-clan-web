export default function SectionTitle({
  title,
  subtitle,
  align = "center",
}) {
  return (
    <div
      style={{
        marginBottom: "60px",
        textAlign: align,
      }}
    >
      <span
        style={{
          display: "inline-block",
          padding: "6px 14px",
          background: "#f59e0b",
          color: "#ffffff",
          borderRadius: "999px",
          fontSize: "13px",
          fontWeight: "700",
          letterSpacing: "1px",
          marginBottom: "18px",
        }}
      >
        AUDI'S CLAN
      </span>

      <h2
        style={{
          fontSize: "42px",
          color: "#0f172a",
          marginBottom: "18px",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          maxWidth: "720px",
          margin: align === "center" ? "0 auto" : "0",
          color: "#64748b",
          lineHeight: "1.8",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}
