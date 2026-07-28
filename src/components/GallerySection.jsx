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
      style={{
        padding: "110px 40px",
        background: "#111827",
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
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          Gallery
        </span>

        <h2
          style={{
            fontSize: "50px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Our Properties & Team
        </h2>

        <p
          style={{
            maxWidth: "760px",
            color: "#D1D5DB",
            lineHeight: "1.8",
            fontSize: "20px",
            marginBottom: "60px",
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
            gap: "25px",
          }}
        >
          {gallery.map((item) => (
            <div
              key={item.title}
              style={{
                overflow: "hidden",
                borderRadius: "18px",
                background: "#1F2937",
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
                  padding: "20px",
                }}
              >
                <h3
                  style={{
                    color: "#F9FAFB",
                    fontSize: "24px",
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
