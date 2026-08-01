import { Link } from "react-router-dom";

import cabin1 from "../assets/images/1782437191001.jpg";
import cabin2 from "../assets/images/1782435978179.jpg";
import cabin3 from "../assets/images/1782436105275.jpg";

const cabins = [
  {
    title: "Premium Cabin Experience",
    image: cabin1,
  },
  {
    title: "Nature Escape Cabin",
    image: cabin2,
  },
  {
    title: "Luxury Forest Cabin",
    image: cabin3,
  },
];

export default function CabinSection() {
  return (
    <section
          data-aos="fade-up"
      style={{
        padding: "120px 40px",
        background: "linear-gradient(180deg,#F8F6F1 0%,#FFFFFF 100%)",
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
          Cabin Collection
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
          Premium Cabin Destinations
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
          Audi's Clan develops and manages premium cabin properties
          designed to deliver exceptional guest experiences while
          generating sustainable long-term investment value.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
            gap: "36px",
          }}
        >
          {cabins.map((item) => (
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
                  Modern architecture, strategic location, premium
                  facilities, and professional management for
                  hospitality excellence.
                </p>

                <Link
                  to="/cabin"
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
            to="/cabin"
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
            Explore All Cabins →
          </Link>
        </div>
      </div>
    </section>
  );
}
