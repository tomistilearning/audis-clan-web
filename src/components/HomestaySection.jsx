import { Link } from "react-router-dom";

import executiveHomestay from "../assets/images/cf1a14dc-70bb-46f5-9227-44678b0f90e2.jpg";
import familyHomestay from "../assets/images/52523896-8076-494e-995f-a4b5d7395cd9.jpg";
import premiumResidence from "../assets/images/4ebe861e-8f94-48da-8ed5-8993fa96999b.jpg";

const homestays = [
  {
    title: "Executive Homestay",
    image: executiveHomestay,
  },
  {
    title: "Family Homestay",
    image: familyHomestay,
  },
  {
    title: "Premium Residence",
    image: premiumResidence,
  },
];

export default function HomestaySection() {
  return (
    <section
      data-aos="fade-up"
      style={{
        padding: "120px 40px",
        background:
          "linear-gradient(180deg, #F8F6F1 0%, #FFFFFF 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            color: "#D4AF37",
            fontWeight: "700",
            letterSpacing: "4px",
            textTransform: "uppercase",
            fontSize: "15px",
          }}
        >
          Homestay Collection
        </span>

        <h2
          style={{
            fontSize: "clamp(38px,5vw,56px)",
            color: "#111827",
            marginTop: "20px",
            marginBottom: "24px",
            lineHeight: "1.15",
            fontFamily: "Georgia",
          }}
        >
          Premium Homestay Experiences
        </h2>

        <p
          style={{
            maxWidth: "760px",
            color: "#555",
            lineHeight: "1.9",
            fontSize: "clamp(17px,2vw,20px)",
            marginBottom: "70px",
          }}
        >
          Professionally operated accommodation with modern facilities,
          strategic locations, and premium service standards designed
          to maximize guest satisfaction and long-term property value.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(340px,1fr))",
            gap: "36px",
          }}
        >          {homestays.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#FFFFFF",
                borderRadius: "22px",
                overflow: "hidden",
                boxShadow: "0 20px 45px rgba(0,0,0,.12)",
                border: "1px solid rgba(212,175,55,.15)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "280px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    top: "18px",
                    left: "18px",
                    background: "#D4AF37",
                    color: "#111827",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "700",
                  }}
                >
                  Premium
                </div>
              </div>

              <div
                style={{
                  padding: "28px",
                }}
              >
                <h3
                  style={{
                    fontSize: "30px",
                    color: "#111827",
                    marginTop: "0",
                    marginBottom: "14px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.9",
                    marginBottom: "24px",
                  }}
                >
                  Professionally operated accommodation with modern
                  facilities, strategic locations, and premium service
                  standards to maximize guest satisfaction.
                </p>

                <Link
                  to="/homestay"
                  style={{
                    color: "#D4AF37",
                    fontWeight: "700",
                    textDecoration: "none",
                  }}
                >
                  Discover More →
                </Link>
              </div>
            </div>
          ))}
                  </div>

        <div
          style={{
            marginTop: "70px",
            textAlign: "center",
          }}
        >
          <Link
            to="/homestay"
            style={{
              display: "inline-block",
              padding: "18px 42px",
              background: "#D4AF37",
              color: "#111827",
              textDecoration: "none",
              borderRadius: "14px",
              fontWeight: "700",
              fontSize: "16px",
              letterSpacing: ".5px",
              boxShadow: "0 14px 35px rgba(212,175,55,.25)",
            }}
          >
            Explore All Homestays →
          </Link>
        </div>
      </div>
    </section>
  );
}