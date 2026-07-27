export default function Home() {
  return (
    <section
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#0f172a 0%,#1e3a8a 50%,#2563eb 100%)",
        color: "#fff",
        textAlign: "center",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: "900px" }}>
        <p
          style={{
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#93c5fd",
            fontWeight: "600",
          }}
        >
          Welcome to Audi's Clan
        </p>

        <h1
          style={{
            fontSize: "64px",
            margin: "20px 0",
            lineHeight: "1.1",
          }}
        >
          Transforming Properties
          <br />
          Into Valuable Assets
        </h1>

        <p
          style={{
            fontSize: "20px",
            opacity: 0.9,
            lineHeight: "1.8",
            marginBottom: "40px",
          }}
        >
          Hospitality • Property • Investment • Homestay • Cabin
        </p>

        <button
          style={{
            padding: "18px 42px",
            background: "#ffffff",
            color: "#1e3a8a",
            border: "none",
            borderRadius: "40px",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          Explore Our Business
        </button>
      </div>
    </section>
  );
}
