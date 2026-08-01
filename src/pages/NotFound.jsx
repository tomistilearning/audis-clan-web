import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0F172A",
        color: "#F8FAFC",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "700px" }}>
        <h1
          style={{
            fontSize: "96px",
            margin: 0,
            color: "#D4AF37",
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontSize: "42px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            color: "#CBD5E1",
            lineHeight: "1.8",
            marginBottom: "40px",
          }}
        >
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/"
          style={{
            background: "#D4AF37",
            color: "#111827",
            textDecoration: "none",
            padding: "16px 34px",
            borderRadius: "12px",
            fontWeight: "700",
          }}
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}