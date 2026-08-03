import { Link } from "react-router-dom";
import premiumCabin from "../assets/images/1782436143261.jpg";
import luxuryHomestay from "../assets/images/luxury-homestay.jpg";
import office1 from "../assets/images/office-1.jpg";
import professionalTeam from "../assets/images/3D6823CB-83B8-4447-9701-E96935D6C1F2.png";
import hospitalityInvestment from "../assets/images/Brown Modern Minimalist Customer Testimonial Instagram Post (2).png";
import managedProperty from "../assets/images/1782436360727.jpg";

export default function Portfolio() {
  const portfolioData = [
  {
    title: "Premium Cabin",
    type: "Featured",
    image: premiumCabin,
    description:
      "Premium hospitality assets professionally managed to maximize operational performance and long-term investment value.",
    link: "https://instagram.com/audiscabinjogja",
  },
  {
    title: "Luxury Homestay",
    type: "Featured",
    image: luxuryHomestay,
    description:
      "Premium hospitality assets professionally managed to maximize operational performance and long-term investment value.",
    link: "https://instagram.com/audishomestayjogja",
  },
  {
    title: "Audi's Clan Office",
    type: "Featured",
    image: office1,
    description:
      "Head office of Audi's Clan where asset management, hospitality operations and strategic planning are coordinated.",
    link: "https://instagram.com/audisclanjogja",
  },
  {
    title: "Professional Team",
    type: "Featured",
    image: professionalTeam,
    description:
      "Experienced professionals dedicated to property management, hospitality operations and investment growth.",
    link: "https://instagram.com/audisclanjogja",
  },
  {
    title: "Hospitality Investment",
    type: "Featured",
    image: hospitalityInvestment,
    description:
      "Investment opportunities designed to maximize long-term hospitality asset value and sustainable returns.",
    link: "https://instagram.com/audisclanjogja",
  },
  {
    title: "Managed Property",
    type: "Featured",
    image: managedProperty,
    description:
      "Properties professionally managed to achieve higher occupancy, better guest experience and stronger profitability.",
    link: "https://instagram.com/audisclanjogja",
  },
];
console.log({
  premiumCabin,
  luxuryHomestay,
  office1,
  professionalTeam,
  hospitalityInvestment,
  managedProperty,
});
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
            {portfolioData.map((project) => (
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
                <img
  src={project.image}
  alt={project.title}
  style={{
    width: "100%",
    height: "240px",
    objectFit: "cover",
    display: "block",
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
