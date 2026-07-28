export default function About() {
  const values = [
    {
      title: "Manage",
      description:
        "Professional management for hospitality and property assets.",
    },
    {
      title: "Sell",
      description:
        "Helping owners maximize property value through strategic sales.",
    },
    {
      title: "Rent",
      description:
        "Optimizing rental performance with modern marketing strategies.",
    },
    {
      title: "Revitalize",
      description:
        "Transforming underperforming properties into premium destinations.",
    },
    {
      title: "Care",
      description:
        "Long-term maintenance and operational excellence for every asset.",
    },
  ];

  return (
    <>
      <section
        style={{
          background:
            "linear-gradient(rgba(15,23,42,.88), rgba(15,23,42,.88)), url('https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "140px 40px",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            ABOUT AUDI'S CLAN
          </span>

          <h1
            style={{
              fontSize: "64px",
              marginTop: "20px",
              maxWidth: "800px",
            }}
          >
            Building Long-Term Property Value Through Hospitality.
          </h1>

          <p
            style={{
              marginTop: "30px",
              maxWidth: "760px",
              lineHeight: "1.9",
              fontSize: "21px",
              color: "#d6dbe6",
            }}
          >
            Audi's Clan is an investment-driven hospitality and property
            management company focused on transforming assets into profitable,
            sustainable, and professionally managed businesses.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "100px 40px",
          background: "#ffffff",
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
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: "60px",
              alignItems: "center",
            }}
          >
            <div>
              <span
                style={{
                  color: "#d4af37",
                  fontWeight: "700",
                }}
              >
                WHO WE ARE
              </span>

              <h2
                style={{
                  fontSize: "42px",
                  margin: "18px 0 24px",
                  color: "#111827",
                }}
              >
                We Manage, Sell, Rent, Revitalize & Care
              </h2>

              <p
                style={{
                  lineHeight: "1.9",
                  color: "#555",
                  fontSize: "19px",
                }}
              >
                Every property has hidden potential. Through operational
                excellence, strategic marketing, renovation, and hospitality
                expertise, Audi's Clan helps property owners unlock long-term
                value while delivering memorable guest experiences.
              </p>
            </div>

            <div
              style={{
                height: "460px",
                borderRadius: "22px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 25px 60px rgba(0,0,0,.18)",
              }}
            />
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#f8fafc",
          padding: "100px 40px",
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
              textAlign: "center",
              fontSize: "42px",
              marginBottom: "60px",
            }}
          >
            Our Core Capabilities
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
              gap: "28px",
            }}
          >
            {values.map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#ffffff",
                  padding: "32px",
                  borderRadius: "18px",
                  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                }}
              >
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "16px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#555",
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
    </>
  );
}
