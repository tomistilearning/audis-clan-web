import { Link } from "react-router-dom";
import teamPhoto from "../assets/images/3D6823CB-83B8-4447-9701-E96935D6C1F2.png";
import officePhoto from "../assets/images/office-1.jpg";

const members = [
  {
    name: "Leadership Team",
    role: "Audi's Clan",
    image: teamPhoto,
  },
  {
    name: "Professional Management",
    role: "Property & Hospitality",
    image: officePhoto,
  },
];

export default function TeamSection() {
  return (
    <section
          data-aos="zoom-in"
      style={{
        background: "linear-gradient(180deg,#FFFFFF 0%,#F8F6F1 100%)",
        padding: "120px 40px",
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
            letterSpacing: "4px",
            fontWeight: "700",
            textTransform: "uppercase",
            fontSize: "15px",
          }}
        >
          Leadership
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
          Meet The Team Behind Audi's Clan
        </h2>

        <p
          style={{
            maxWidth: "820px",
            color: "#555",
            lineHeight: "1.9",
            fontSize: "clamp(17px,2vw,20px)",
            marginBottom: "70px",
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
            gap: "36px",
          }}
        >
          {members.map((member) => (
            <div
              key={member.name}
              style={{
                background: "#FFFFFF",
                borderRadius: "22px",
                overflow: "hidden",
                border: "1px solid rgba(212,175,55,.18)",
                boxShadow: "0 20px 45px rgba(0,0,0,.10)",
              }}
            >
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                decoding="async"
                style={{
                  width: "100%",
                  height: "380px",
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  padding: "30px",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    background: "rgba(212,175,55,.12)",
                    color: "#D4AF37",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "700",
                    marginBottom: "18px",
                  }}
                >
                  Leadership
                </span>

                <h3
                  style={{
                    margin: "0 0 12px",
                    color: "#111827",
                    fontSize: "30px",
                  }}
                >
                  {member.name}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.8",
                    marginBottom: "24px",
                  }}
                >
                  {member.role}
                </p>

                <span
                  style={{
                    color: "#D4AF37",
                    fontWeight: "700",
                  }}
                >
                  View Profile →
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "70px",
          }}
        >
          <Link
            to="/about"
            style={{
              display: "inline-block",
              background: "#111827",
              color: "#FFFFFF",
              padding: "18px 42px",
              textDecoration: "none",
              borderRadius: "14px",
              fontWeight: "700",
              letterSpacing: ".5px",
              boxShadow: "0 14px 35px rgba(17,24,39,.25)",
            }}
          >
            Meet Our Team →
          </Link>
        </div>
      </div>
    </section>
  );
}
