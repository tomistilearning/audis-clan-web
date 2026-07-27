export default function Portfolio() {
  const projects = [
    {
      title: "Luxury Villa Development",
      category: "Hospitality",
      description:
        "Premium villa development designed for luxury tourism and long-term investment value.",
    },
    {
      title: "Modern Homestay Network",
      category: "Hospitality",
      description:
        "A growing collection of comfortable homestays managed with professional hospitality standards.",
    },
    {
      title: "Commercial Property",
      category: "Property",
      description:
        "Development of commercial properties that support sustainable business growth.",
    },
    {
      title: "Investment Portfolio",
      category: "Investment",
      description:
        "Strategic investment opportunities focused on long-term profitability and asset appreciation.",
    },
    {
      title: "Asset Optimization",
      category: "Asset Management",
      description:
        "Improving operational efficiency and increasing the value of existing property assets.",
    },
    {
      title: "Future Development",
      category: "Expansion",
      description:
        "Upcoming hospitality and property projects prepared for future business expansion.",
    },
  ];

  return (
    <section
      style={{
        padding: "120px 60px",
        background: "#ffffff",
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
          Our Portfolio
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            maxWidth: "720px",
            margin: "0 auto 60px",
            lineHeight: "1.8",
          }}
        >
          Audi's Clan continues to develop high-quality hospitality,
          property, and investment projects that create sustainable value
          for partners, investors, and communities.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                background: "#ffffff",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <div
                style={{
                  height: "220px",
                  background:
                    "linear-gradient(135deg, #1e293b, #334155)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "56px",
                }}
              >
                🏢
              </div>

              <div
                style={{
                  padding: "28px",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    background: "#f59e0b",
                    color: "#ffffff",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    marginBottom: "18px",
                  }}
                >
                  {project.category}
                </span>

                <h3
                  style={{
                    marginBottom: "14px",
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.8",
                    marginBottom: "24px",
                  }}
                >
                  {project.description}
                </p>

                <button
                  style={{
                    background: "#1e293b",
                    color: "#ffffff",
                    border: "none",
                    padding: "12px 22px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
