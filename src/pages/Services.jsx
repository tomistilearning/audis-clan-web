export default function Services() {
  const services = [
    {
      title: "Hospitality Management",
      description:
        "Professional management for hotels, villas, homestays, and hospitality businesses.",
    },
    {
      title: "Property Development",
      description:
        "Planning, construction, renovation, and development of high-value properties.",
    },
    {
      title: "Investment Consulting",
      description:
        "Helping investors identify profitable opportunities and long-term growth strategies.",
    },
    {
      title: "Asset Management",
      description:
        "Maximizing property performance through efficient operational and financial management.",
    },
    {
      title: "Business Partnership",
      description:
        "Building strategic partnerships to expand hospitality and property portfolios.",
    },
    {
      title: "Market Research",
      description:
        "Providing market insights and feasibility studies before investment decisions.",
    },
  ];

  return (
    <section
      style={{
        padding: "120px 60px",
        background: "#f8fafc",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Our Services
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            maxWidth: "700px",
            margin: "0 auto 60px",
            lineHeight: "1.8",
          }}
        >
          Audi's Clan delivers comprehensive hospitality, property,
          investment, and asset management solutions designed for sustainable
          business growth.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          {services.map((service, index) => (
            <div
              key={index}
              style={{
                background: "#ffffff",
                padding: "32px",
                borderRadius: "16px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <div
                style={{
                  fontSize: "40px",
                  marginBottom: "20px",
                }}
              >
                ⭐
              </div>

              <h3
                style={{
                  marginBottom: "16px",
                }}
              >
                {service.title}
              </h3>

              <p
                style={{
                  color: "#666",
                  lineHeight: "1.7",
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
