import { Link } from "react-router-dom";

export default function Portfolio() {
  const projects = [
    {
      title: "Audi's Cabin",
      type: "Hospitality",
      description:
        "A modern cabin concept surrounded by nature, offering a premium stay experience with a focus on comfort and tranquility.",
      link:
        "https://www.instagram.com/p/Da5Ci9gmXTn/?igsh=MWljZ3hiOGdrdjZlag==",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Audi's Homestay",
      type: "Hospitality",
      description:
        "A comfortable homestay managed with professional hospitality standards for families, travelers, and business guests.",
      link:
        "https://www.instagram.com/p/Da41jLsDx7b/?igsh=MTZxaXd5c3BvNThiMQ==",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <>
      <section
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          backgroundImage:
            "linear-gradient(rgba(15,23,42,.82), rgba(15,23,42,.82)), url('https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            OUR PORTFOLIO
          </span>

          <h1
            style={{
              fontSize: "64px",
              marginTop: "20px",
              marginBottom: "30px",
              maxWidth: "760px",
              lineHeight: "1.1",
            }}
          >
            Hospitality &
            Property Portfolio
          </h1>

          <p
            style={{
              maxWidth: "720px",
              color: "#d6dbe6",
              lineHeight: "1.9",
              fontSize: "21px",
            }}
          >
            Selected hospitality and property projects managed and
            developed by Audi's Clan.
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
              gridTemplateColumns:
                "repeat(auto-fit,minmax(340px,1fr))",
              gap: "40px",
            }}
          >
            {projects.map((project) => (
              <div
                key={project.title}
                style={{
                  background: "#ffffff",
                  borderRadius: "22px",
                  overflow: "hidden",
                  boxShadow:
                    "0 15px 40px rgba(0,0,0,.08)",
                }}
              >
                <div
                  style={{
                    height: "240px",
                    backgroundImage: `url(${project.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                                <div
                  style={{
                    padding: "32px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      background: "#d4af37",
                      color: "#111827",
                      padding: "6px 14px",
                      borderRadius: "999px",
                      fontSize: "13px",
                      fontWeight: "700",
                      marginBottom: "18px",
                    }}
                  >
                    {project.type}
                  </span>

                  <h3
                    style={{
                      fontSize: "30px",
                      marginBottom: "18px",
                      color: "#111827",
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      color: "#555",
                      lineHeight: "1.8",
                      marginBottom: "28px",
                    }}
                  >
                    {project.description}
                  </p>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      background: "#0f172a",
                      color: "#ffffff",
                      textDecoration: "none",
                      padding: "14px 28px",
                      borderRadius: "10px",
                      fontWeight: "700",
                    }}
                  >
                    View on Instagram
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#0f172a",
          color: "#ffffff",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            GROW WITH AUDI'S CLAN
          </span>

          <h2
            style={{
              fontSize: "48px",
              marginTop: "20px",
              marginBottom: "24px",
            }}
          >
            Let's Build Valuable Property Investments Together
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              maxWidth: "720px",
              margin: "0 auto",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            We collaborate with property owners and investors to create
            sustainable hospitality businesses and maximize long-term
            investment value.
          </p>

          <div
            style={{
              marginTop: "50px",
            }}
          >
            <Link
              to="/contact"
              style={{
                display: "inline-block",
                background: "#d4af37",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Contact Audi's Clan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
