import { Link } from "react-router-dom";

const members = [
  {
    name: "Leadership Team",
    role: "Audi's Clan",
    image: "/images/team1.jpg",
  },
  {
    name: "Professional Management",
    role: "Property & Hospitality",
    image: "/images/team2.jpg",
  },
  {
    name: "Operational Excellence",
    role: "Investment Driven",
    image: "/images/team3.jpg",
  },
];

export default function TeamSection() {
  return (
    <section
      style={{
        background: "#ffffff",
        padding: "110px 40px",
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
          Leadership
        </span>

        <h2
          style={{
            fontSize: "50px",
            color: "#111827",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Meet The Team Behind Audi's Clan
        </h2>

        <p
          style={{
            maxWidth: "820px",
            color: "#555",
            lineHeight: "1.9",
            fontSize: "20px",
            marginBottom: "60px",
          }}
        >
          Audi's Clan is driven by a multidisciplinary team with
          expertise in hospitality operations, property asset
          management, investment strategy, and business development.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: "30px",
          }}
        >
          {members.map((member) => (
            <div
              key={member.name}
              style={{
                background: "#F8F6F1",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 12px 30px rgba(0,0,0,.08)",
              }}
            >
              <img
                src={member.image}
                alt={member.name}
                style={{
                  width: "100%",
                  height: "360px",
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  padding: "28px",
                }}
              >
                <h3
                  style={{
                    marginBottom: "10px",
                    color: "#111827",
                    fontSize: "28px",
                  }}
                >
                  {member.name}
                </h3>

                <p
                  style={{
                    color: "#D4AF37",
                    fontWeight: "700",
                  }}
                >
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "55px",
          }}
        >
          <Link
            to="/about"
            style={{
              display: "inline-block",
              background: "#111827",
              color: "#fff",
              padding: "16px 36px",
              textDecoration: "none",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            Learn More About Us
          </Link>
        </div>
      </div>
    </section>
  );
}
