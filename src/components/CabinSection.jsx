import { Link } from "react-router-dom";

const cabins = [
  {
    title: "Premium Cabin Experience",
    image: "/images/cabin1.jpg",
  },
  {
    title: "Nature Escape Cabin",
    image: "/images/cabin2.jpg",
  },
  {
    title: "Luxury Forest Cabin",
    image: "/images/cabin3.jpg",
  },
];

export default function CabinSection() {
  return (
    <section
      style={{
        padding: "110px 40px",
        background: "#ffffff",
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
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          Cabin Collection
        </span>

        <h2
          style={{
            fontSize: "48px",
            color: "#111827",
            marginTop: "18px",
            marginBottom: "20px",
          }}
        >
          Premium Cabin Destinations
        </h2>

        <p
          style={{
            maxWidth: "760px",
            color: "#555",
            lineHeight: "1.8",
            fontSize: "19px",
            marginBottom: "60px",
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
            gap: "30px",
          }}
        >
          {cabins.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#fff",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 12px 30px rgba(0,0,0,.08)",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  padding: "24px",
                }}
              >
                <h3
                  style={{
                    fontSize: "28px",
                    color: "#111827",
                    marginBottom: "12px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.8",
                  }}
                >
                  Modern architecture, strategic location, premium
                  facilities, and professional management for
                  hospitality excellence.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "55px",
            textAlign: "center",
          }}
        >
          <Link
            to="/cabin"
            style={{
              display: "inline-block",
              padding: "16px 36px",
              background: "#D4AF37",
              color: "#111827",
              textDecoration: "none",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            Explore Cabin
          </Link>
        </div>
      </div>
    </section>
  );
}
