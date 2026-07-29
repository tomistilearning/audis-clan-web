import { Link } from "react-router-dom";

const homestays = [
  {
    title: "Executive Homestay",
    image: "/images/homestay1.jpg",
  },
  {
    title: "Family Homestay",
    image: "/images/homestay2.jpg",
  },
  {
    title: "Premium Residence",
    image: "/images/homestay3.jpg",
  },
];

export default function HomestaySection() {
  return (
    <section
      style={{
        padding: "110px 40px",
        background: "#F8F6F1",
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
          Homestay Collection
        </span>

        <h2
          style={{
            fontSize: "48px",
            color: "#111827",
            marginTop: "18px",
            marginBottom: "20px",
          }}
        >
          Comfortable Living,
          Premium Hospitality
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
          Our homestay portfolio is professionally managed to provide
          exceptional guest experiences while delivering sustainable
          occupancy and long-term investment performance.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
            gap: "30px",
          }}
        >
          {homestays.map((item) => (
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
                loading="lazy"
                decoding="async"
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
                  Professionally operated accommodation with modern
                  facilities, strategic locations, and premium service
                  standards to maximize guest satisfaction.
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
            to="/homestay"
            style={{
              display: "inline-block",
              padding: "16px 36px",
              background: "#111827",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            Explore Homestays
          </Link>
        </div>
      </div>
    </section>
  );
}
