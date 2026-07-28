export default function CompanyHighlights() {
  const highlights = [
    {
      value: "10+",
      title: "Managed Properties",
      description:
        "Hospitality and property assets managed with professional standards.",
    },
    {
      value: "5",
      title: "Core Services",
      description:
        "Manage, Sell, Rent, Revitalize, and Care for every investment asset.",
    },
    {
      value: "100%",
      title: "Client Commitment",
      description:
        "Every partnership is built on transparency, quality, and long-term growth.",
    },
    {
      value: "24/7",
      title: "Hospitality Support",
      description:
        "Operational support focused on guest satisfaction and asset performance.",
    },
  ];

  return (
    <section
      style={{
        background: "#0f172a",
        color: "#ffffff",
        padding: "100px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            COMPANY HIGHLIGHTS
          </span>

          <h2
            style={{
              fontSize: "46px",
              marginTop: "20px",
              marginBottom: "24px",
            }}
          >
            Trusted Hospitality & Property Partner
          </h2>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              color: "#cbd5e1",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            Audi's Clan is committed to building sustainable hospitality
            businesses and increasing long-term investment value through
            professional management and strategic partnerships.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "28px",
          }}
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#1e293b",
                borderRadius: "20px",
                padding: "36px",
                border: "1px solid rgba(212,175,55,.2)",
              }}
            >
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "48px",
                  marginBottom: "18px",
                }}
              >
                {item.value}
              </h2>

              <h3
                style={{
                  marginBottom: "16px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "1.8",
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
