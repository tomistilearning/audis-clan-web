import { Link } from "react-router-dom";

const portfolio = [
  {
    image: "/images/cabin1.jpg",
    title: "Premium Cabin",
    category: "Hospitality",
  },
  {
    image: "/images/homestay1.jpg",
    title: "Luxury Homestay",
    category: "Property",
  },
  {
    image: "/images/cabin2.jpg",
    title: "Nature Escape",
    category: "Investment",
  },
];

export default function PortfolioPreview() {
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
            letterSpacing: "3px",
            fontWeight: "700",
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </span>

        <h2
          style={{
            fontSize: "50px",
            color: "#111827",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Selected Properties
        </h2>

        <p
          style={{
            maxWidth: "760px",
            color: "#555",
            lineHeight: "1.8",
            fontSize: "20px",
            marginBottom: "60px",
          }}
        >
          Explore a selection of Audi's Clan hospitality and real
          estate projects that demonstrate our commitment to
          sustainable asset growth, premium guest experiences,
          and long-term investment value.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
            gap: "35px",
          }}
        >
          {portfolio.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#fff",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 15px 35px rgba(0,0,0,.08)",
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
                  padding: "28px",
                }}
              >
                <span
                  style={{
                    color: "#D4AF37",
                    fontWeight: "700",
                    fontSize: "14px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                  }}
                >
                  {item.category}
                </span>

                <h3
                  style={{
                    marginTop: "12px",
                    color: "#111827",
                    fontSize: "28px",
                  }}
                >
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "60px",
            textAlign: "center",
          }}
        >
          <Link
            to="/portfolio"
            style={{
              display: "inline-block",
              padding: "16px 36px",
              background: "#111827",
              color: "#fff",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            View Complete Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
