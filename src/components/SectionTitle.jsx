export default function SectionTitle({
  title,
  subtitle,
}) {
  return (
    <div
      style={{
        textAlign: "center",
        marginBottom: "60px",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "18px",
          color: "#0f172a",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          color: "#64748b",
          lineHeight: "1.8",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}
