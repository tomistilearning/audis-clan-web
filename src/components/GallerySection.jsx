const gallery = [
  {
    image: "/images/office.jpg",
    title: "Audi's Clan Office",
  },
  {
    image: "/images/team.jpg",
    title: "Professional Team",
  },
  {
    image: "/images/cabin1.jpg",
    title: "Premium Cabin",
  },
  {
    image: "/images/homestay1.jpg",
    title: "Luxury Homestay",
  },
  {
    image: "/images/cabin2.jpg",
    title: "Hospitality Investment",
  },
  {
    image: "/images/homestay2.jpg",
    title: "Managed Property",
  },
];

export default function GallerySection() {
  return (
    <section
          data-aos="fade-up"
      style={{
        padding: "120px 40px",
        background: "linear-gradient(180deg,#111827 0%,#0A0A0A 100%)",
        color: "#fff",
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
          Gallery
        </span>

        <h2
          style={{
            fontSize: "clamp(38px,5vw,56px)",
            marginTop: "20px",
            marginBottom: "24px",
            color: "#F5F5DC",
            lineHeight: "1.15",
            fontFamily: "Georgia",
          }}
        >
          Our Properties & Team
        </h2>

        <p
          style={{
            maxWidth: "760px",
            color: "#D1D5DB",
            lineHeight: "1.9",
            fontSize: "clamp(17px,2vw,20px)",
            marginBottom: "70px",
          }}
        >
          A glimpse into Audi's Clan portfolio, hospitality
          developments, corporate office, and the people behind our
          investment-driven property management services.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: "30px",
          }}
        >
          {gallery.map((item) => (
            <div
              key={item.title}
              style={{
                overflow: "hidden",
                borderRadius: "22px",
                background: "#1A1A1A",
                border: "1px solid rgba(212,175,55,.18)",
                boxShadow: "0 20px 45px rgba(0,0,0,.35)",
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
                    right: "18px",
                    background: "#D4AF37",
                    color: "#111827",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    fontSize: "13px",
                  }}
                >
                  Featured
                </div>
              </div>

              <div
                style={{
                  padding: "26px",
                }}
              >
                <h3
                  style={{
                    color: "#F5F5DC",
                    fontSize: "28px",
                    marginTop: 0,
                    marginBottom: "12px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#D1D5DB",
                    lineHeight: "1.8",
                    margin: 0,
                  }}
                >
                  Premium hospitality assets professionally managed to
                  maximize operational performance and long-term
                  investment value.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
