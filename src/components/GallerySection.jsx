export default function GallerySection() {
  const gallery = [
    {
      title: "Audi's Cabin",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Audi's Homestay",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Hospitality",
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Investment",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <section
      style={{
        background: "#ffffff",
        padding: "100px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            PROPERTY GALLERY
          </span>

          <h2
            style={{
              fontSize: "46px",
              marginTop: "20px",
              marginBottom: "24px",
              color: "#111827",
            }}
          >
            Explore Audi's Clan Portfolio
          </h2>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              color: "#64748b",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            A collection of hospitality and investment properties
            managed by Audi's Clan.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "24px",
          }}
        >
          {gallery.map((item) => (
            <div
              key={item.title}
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 15px 35px rgba(0,0,0,.12)",
                background: "#ffffff",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "220px",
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
                    color: "#111827",
                    marginBottom: "8px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#64748b",
                  }}
                >
                  Audi's Clan Property Collection
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "50px",
          }}
        >
          <a
            href="https://www.instagram.com/theaudisclanjogja/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "#d4af37",
              color: "#111827",
              textDecoration: "none",
              padding: "16px 36px",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            Visit Our Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
