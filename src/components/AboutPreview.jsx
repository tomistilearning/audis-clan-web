import { Link } from "react-router-dom";
import officeImage from "../assets/images/office-1.jpg";

export default function AboutPreview() {
  return (
    <section
         data-aos="fade-right"
      style={{
        padding: "120px 40px",
        background: "linear-gradient(180deg,#0A0A0A 0%,#121212 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
      >
        <div>
          <img
            src={officeImage}
            alt="Audi's Clan Office"
              loading="lazy"
              decoding="async"
            style={{
              width: "100%",
              borderRadius: "22px",
              objectFit: "cover",
              boxShadow: "0 30px 60px rgba(0,0,0,.35)",
            }}
          />
        </div>

        <div>
          <span
            style={{
              color: "#D4AF37",
              letterSpacing: "4px",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "15px",
            }}
          >
            About Audi's Clan
          </span>

          <h2
            style={{
              fontSize: "clamp(38px,5vw,56px)",
              color: "#F5F5DC",
              marginTop: "20px",
              marginBottom: "28px",
              lineHeight: "1.15",
              fontFamily: "Georgia",
            }}
          >
            Investment-Driven Property Asset Management
          </h2>

          <p
            style={{
              color: "#D1D5DB",
              fontSize: "clamp(17px,2vw,20px)",
              lineHeight: "1.9",
              maxWidth: "760px",
              marginBottom: "22px",
            }}
          >
            Audi's Clan is a premier, investment-driven property asset
            management firm specializing in high-yield turnaround
            strategies for the hospitality and real estate sectors.
          </p>

          <p
            style={{
              color: "#D1D5DB",
              fontSize: "clamp(17px,2vw,20px)",
              lineHeight: "1.9",
              maxWidth: "760px",
              marginBottom: "22px",
            }}
          >
            Operating with the precision and strategic foresight of a
            specialized hedge fund, we deploy private capital and
            operational expertise to maximize the financial,
            commercial, and public value of diverse property
            portfolios.
          </p>

          <p
            style={{
              color: "#D1D5DB",
              fontSize: "clamp(17px,2vw,20px)",
              lineHeight: "1.9",
              maxWidth: "760px",
              marginBottom: "40px",
            }}
          >
            We bridge the gap between underutilized real estate and
            institutional-grade profitability through strategic asset
            optimization, monetization, and sustainable value creation.
          </p>

          <Link
            to="/about"
            style={{
              display: "inline-block",
              background: "#D4AF37",
              color: "#111827",
              textDecoration: "none",
              padding: "18px 42px",
              borderRadius: "14px",
              fontWeight: "700",
              fontSize: "16px",
              letterSpacing: ".5px",
              transition: "all .35s ease",
              boxShadow: "0 14px 35px rgba(212,175,55,.25)",
            }}
          >
            Learn More →
          </Link>
        </div>
      </div>
    </section>
  );
}
