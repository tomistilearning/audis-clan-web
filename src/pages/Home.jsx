export default function Home() {
  return (
    <>
    <section
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 24px",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
        color: "#ffffff",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "56px",
            marginBottom: "20px",
          }}
        >
          Audi's Clan
        </h1>

        <h2
          style={{
            fontSize: "28px",
            fontWeight: "400",
            marginBottom: "18px",
          }}
        >
          Transforming Properties Into Valuable Assets
        </h2>

        <p
          style={{
            fontSize: "18px",
            opacity: 0.85,
            marginBottom: "40px",
          }}
        >
          Hospitality • Property • Investment
        </p>

        <button
          style={{
            padding: "16px 34px",
            borderRadius: "8px",
            border: "none",
            background: "#f59e0b",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Explore Our Business
        </button>
      </div>
        </section>

<section
  style={{
    padding: "100px 60px",
    background: "#f8fafc",
  }}
>
  <h2
    style={{
      textAlign: "center",
      fontSize: "40px",
      marginBottom: "60px",
    }}
  >
    Our Business
  </h2>

<div
  style={{
    display: "flex",
    gap: "30px",
    justifyContent: "center",
    flexWrap: "wrap",
  }}
>

  <div
    style={{
      width: "300px",
      background: "#ffffff",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    }}
  >
    <h3>Hospitality</h3>

    <p>
      Premium hospitality management with exceptional guest experiences.
    </p>
  </div>

  <div
  style={{
    width: "300px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  }}
>
  <h3>Property</h3>

  <p>
    Strategic property development and asset optimization.
  </p>
</div>

  <div
  style={{
    width: "300px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  }}
>
  <h3>Investment</h3>

  <p>
    Creating sustainable investment opportunities for long-term growth.
  </p>
</div>

</div>

</section>

  </>
  );
}
