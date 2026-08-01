import { Link } from "react-router-dom";
import officeHero from "../assets/images/office-1-compressed.jpg";
import logo from "../assets/images/logo-gold.png";
export default function HeroSection() {
  return (
    <section
      data-aos="fade-up"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundImage: `
linear-gradient(
rgba(10,10,10,.55),
rgba(10,10,10,.78)
),
url(${officeHero})
`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#F5F5DC",
        padding: "120px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <img
  src={logo}
  alt="Audi's Clan"
  style={{
    width: "130px",
    marginBottom: "32px",
  }}
/>
        <span
          style={{
            color: "#D4AF37",
            letterSpacing: "5px",
            fontWeight: "700",
            textTransform: "uppercase",
          }}
        >
          Turning Sites into Solutions.
        </span>

        <h1
          style={{
            fontFamily: "Georgia",
            fontSize: "clamp(42px,7vw,88px)",
            lineHeight: "1.1",
            marginTop: "24px",
            marginBottom: "36px",
            maxWidth: "900px",
          }}
        >
          Investment-Driven
          <br />
          Property Asset
          <span style={{ color: "#D4AF37" }}>
            {" "}
            Management
          </span>
        </h1>

        <p
          style={{
                   maxWidth: "760px",
                   color: "#E5E7EB",
                   lineHeight: "1.9",
                   fontSize: "clamp(17px,2vw,22px)",
                   fontWeight: "400",
          }}
        >
          Audi's Clan is a premier investment-driven property asset
          management firm specializing in high-yield turnaround
          strategies across hospitality and commercial real estate.
          We transform underutilized properties into sustainable,
          institutional-grade investment assets.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "60px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Link
            to="/portfolio"
            style={{
              background: "#D4AF37",
              color: "#0A0A0A",
              textDecoration: "none",
              padding: "18px 42px",
              borderRadius: "14px",
              fontWeight: "700",
               fontSize: "17px",
               letterSpacing: ".5px",
               transition: "all .35s ease",
               boxShadow: "0 14px 35px rgba(212,175,55,.35)",
               display: "inline-flex",
               alignItems: "center",
               justifyContent: "center",
            }}
          >
            Explore Portfolio →
          </Link>

<Link
  to="/contact"
  style={{
    border: "2px solid #D4AF37",
    color: "#D4AF37",
    textDecoration: "none",
    padding: "18px 42px",
    borderRadius: "14px",
    fontWeight: "700",
    fontSize: "17px",
    letterSpacing: ".5px",
    transition: "all .35s ease",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  Let's Talk
</Link>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            marginTop: "72px",
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "36px",
                margin: 0,
              }}
            >
              MANAGE
            </h2>

            <p>Institutional-grade Management</p>
          </div>

          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "36px",
                margin: 0,
              }}
            >
              SELL
            </h2>

            <p>Data-driven Asset Strategy</p>
          </div>

          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "36px",
                margin: 0,
              }}
            >
              RENT
            </h2>

            <p>Yield Optimization</p>
          </div>

          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "36px",
                margin: 0,
              }}
            >
              REVITALIZE
            </h2>

            <p>Transform Underutilized Assets</p>
          </div>

          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "36px",
                margin: 0,
              }}
            >
              CARE
            </h2>

            <p>Long-Term Preservation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
