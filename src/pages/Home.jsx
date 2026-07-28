import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          backgroundImage:
            "linear-gradient(rgba(10,18,36,.75), rgba(10,18,36,.75)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          padding: "80px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              fontWeight: "700",
              letterSpacing: "3px",
              fontSize: "14px",
            }}
          >
            THE AUDI'S CLAN JOGJA
          </span>

          <h1
            style={{
              fontSize: "72px",
              lineHeight: "1.1",
              marginTop: "20px",
              marginBottom: "30px",
              maxWidth: "820px",
            }}
          >
            Property &
            <span style={{ color: "#d4af37" }}>
              {" "}
              Hospitality{" "}
            </span>
            Investment
          </h1>

          <p
            style={{
              fontSize: "22px",
              color: "#d6dbe6",
              lineHeight: "1.8",
              maxWidth: "720px",
            }}
          >
            We Manage, Sell, Rent, Revitalize and Care.
            Transforming underutilized properties into
            premium hospitality and high-yield investment
            assets across Indonesia.
          </p>

          <div
            style={{
              display: "flex",
              gap: "18px",
              marginTop: "50px",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/portfolio"
              style={{
                background: "#d4af37",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Explore Portfolio
            </Link>

            <Link
              to="/contact"
              style={{
                border: "2px solid #d4af37",
                color: "#d4af37",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Contact Us
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "60px",
              marginTop: "80px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "42px",
                }}
              >
                10+
              </h2>

              <p>Managed Properties</p>
            </div>

            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "42px",
                }}
              >
                5
              </h2>

              <p>Core Services</p>
            </div>

            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "42px",
                }}
              >
                100%
              </h2>

              <p>Client Commitment</p>
            </div>
          </div>
        </div>
      </section>
            <section
        style={{
          padding: "100px 40px",
          background: "#ffffff",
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
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "50px",
              alignItems: "center",
            }}
          >
            <div>
              <span
                style={{
                  color: "#d4af37",
                  fontWeight: "700",
                  letterSpacing: "2px",
                }}
              >
                ABOUT US
              </span>

              <h2
                style={{
                  fontSize: "42px",
                  color: "#111827",
                  marginTop: "18px",
                  marginBottom: "24px",
                }}
              >
                Transforming Properties Into Valuable Assets
              </h2>

              <p
                style={{
                  fontSize: "20px",
                  lineHeight: "1.9",
                  color: "#555",
                  marginBottom: "30px",
                }}
              >
                Audi's Clan is a property and hospitality asset management
                company that focuses on managing, revitalizing, renting,
                selling, and developing investment-driven properties into
                sustainable, profitable assets.
              </p>

              <Link
                to="/about"
                style={{
                  display: "inline-block",
                  background: "#0f172a",
                  color: "#ffffff",
                  padding: "14px 30px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Learn More
              </Link>
            </div>

            <div
              style={{
                height: "420px",
                borderRadius: "20px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 20px 60px rgba(0,0,0,.18)",
              }}
            />
          </div>
        </div>
      </section>
            <section
        style={{
          background: "#f8fafc",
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
              THE AUDI'S CLAN JOGJA
            </span>

            <h2
              style={{
                fontSize: "46px",
                marginTop: "20px",
                color: "#111827",
              }}
            >
              Building Better Hospitality Investments
            </h2>

            <p
              style={{
                maxWidth: "760px",
                margin: "24px auto 0",
                color: "#64748b",
                lineHeight: "1.9",
                fontSize: "20px",
              }}
            >
              We help property owners transform villas, cabins,
              homestays and hospitality assets into profitable,
              professionally managed investments.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(220px,1fr))",
              gap: "24px",
            }}
          >
                        {[
              "Manage",
              "Sell",
              "Rent",
              "Revitalize",
              "Care",
            ].map((item) => (
              <div
                key={item}
                style={{
                  background: "#ffffff",
                  borderRadius: "18px",
                  padding: "32px",
                  textAlign: "center",
                  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                }}
              >
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "#d4af37",
                    color: "#111827",
                    margin: "0 auto 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "700",
                  }}
                >
                  {item.charAt(0)}
                </div>

                <h3
                  style={{
                    marginBottom: "16px",
                    color: "#111827",
                  }}
                >
                  {item}
                </h3>

                <p
                  style={{
                    color: "#64748b",
                    lineHeight: "1.8",
                  }}
                >
                  Audi's Clan delivers professional {item.toLowerCase()} services
                  with a focus on hospitality excellence, sustainable growth,
                  and long-term property value.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
            <section
        style={{
          background: "#0f172a",
          color: "#ffffff",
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
              WHY CHOOSE US
            </span>

            <h2
              style={{
                fontSize: "46px",
                marginTop: "20px",
              }}
            >
              Your Trusted Hospitality &
              Property Partner
            </h2>

            <p
              style={{
                maxWidth: "760px",
                margin: "24px auto 0",
                color: "#cbd5e1",
                lineHeight: "1.9",
                fontSize: "20px",
              }}
            >
              We combine hospitality experience,
              operational excellence, strategic investment,
              and long-term asset management into one
              integrated solution.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(260px,1fr))",
              gap: "28px",
            }}
          >
                        {[
              {
                title: "Professional Management",
                description:
                  "Experienced hospitality and property management focused on operational excellence.",
              },
              {
                title: "Investment Focus",
                description:
                  "Every decision is designed to increase long-term asset value and sustainable returns.",
              },
              {
                title: "Hospitality Excellence",
                description:
                  "Delivering memorable guest experiences through consistent quality and service.",
              },
              {
                title: "Long-Term Partnership",
                description:
                  "We work closely with property owners to build sustainable business growth together.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#1e293b",
                  borderRadius: "18px",
                  padding: "32px",
                  border: "1px solid rgba(212,175,55,.25)",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "#d4af37",
                    color: "#111827",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "700",
                    fontSize: "24px",
                    marginBottom: "24px",
                  }}
                >
                  ✓
                </div>

                <h3
                  style={{
                    marginBottom: "16px",
                    color: "#ffffff",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#cbd5e1",
                    lineHeight: "1.8",
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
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
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(340px,1fr))",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,.15)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
              alt="Audi's Cabin"
              style={{
                width: "100%",
                height: "480px",
                objectFit: "cover",
              }}
            />
          </div>

          <div>
            <span
              style={{
                color: "#d4af37",
                letterSpacing: "3px",
                fontWeight: "700",
              }}
            >
              FEATURED PROPERTY
            </span>

            <h2
              style={{
                fontSize: "46px",
                marginTop: "20px",
                marginBottom: "24px",
                color: "#111827",
              }}
            >
              Audi's Cabin
            </h2>

            <p
              style={{
                color: "#64748b",
                lineHeight: "1.9",
                fontSize: "20px",
              }}
            >
              Experience a peaceful getaway surrounded by nature.
              Audi's Cabin combines modern comfort, minimalist
              architecture, and unforgettable hospitality to create
              a premium stay experience.
            </p>
                        <div
              style={{
                display: "flex",
                gap: "30px",
                margin: "36px 0",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "8px",
                  }}
                >
                  Nature
                </h3>
                <p style={{ color: "#64748b" }}>
                  Peaceful surroundings
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "8px",
                  }}
                >
                  Comfort
                </h3>
                <p style={{ color: "#64748b" }}>
                  Modern cabin facilities
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "8px",
                  }}
                >
                  Hospitality
                </h3>
                <p style={{ color: "#64748b" }}>
                  Professional guest service
                </p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "18px",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://www.instagram.com/p/Da5Ci9gmXTn/?igsh=MWljZ3hiOGdrdjZlag=="
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#d4af37",
                  color: "#111827",
                  padding: "16px 32px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  textDecoration: "none",
                }}
              >
                View on Instagram
              </a>

              <Link
                to="/portfolio"
                style={{
                  border: "2px solid #d4af37",
                  color: "#d4af37",
                  padding: "16px 32px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  textDecoration: "none",
                }}
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
            <section
        style={{
          background: "#f8fafc",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(340px,1fr))",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                color: "#d4af37",
                letterSpacing: "3px",
                fontWeight: "700",
              }}
            >
              FEATURED PROPERTY
            </span>

            <h2
              style={{
                fontSize: "46px",
                marginTop: "20px",
                marginBottom: "24px",
                color: "#111827",
              }}
            >
              Audi's Homestay
            </h2>

            <p
              style={{
                color: "#64748b",
                lineHeight: "1.9",
                fontSize: "20px",
              }}
            >
              Audi's Homestay offers a warm and comfortable stay for
              families, business travelers, and holiday guests with
              professional hospitality management and a welcoming
              atmosphere.
            </p>

            <div
              style={{
                display: "flex",
                gap: "30px",
                margin: "36px 0",
                flexWrap: "wrap",
              }}
            >
                            <div>
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "8px",
                  }}
                >
                  Family Friendly
                </h3>

                <p style={{ color: "#64748b" }}>
                  Comfortable for families and groups.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "8px",
                  }}
                >
                  Strategic Location
                </h3>

                <p style={{ color: "#64748b" }}>
                  Easy access to tourism and business destinations.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#d4af37",
                    marginBottom: "8px",
                  }}
                >
                  Professional Service
                </h3>

                <p style={{ color: "#64748b" }}>
                  Managed with Audi's Clan hospitality standards.
                </p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "18px",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://www.instagram.com/p/Da41jLsDx7b/?igsh=MTZxaXd5c3BvNThiMQ=="
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#d4af37",
                  color: "#111827",
                  padding: "16px 32px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                View on Instagram
              </a>

              <Link
                to="/portfolio"
                style={{
                  border: "2px solid #d4af37",
                  color: "#d4af37",
                  padding: "16px 32px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                View Portfolio
              </Link>
            </div>
          </div>

          <div
            style={{
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,.15)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
              alt="Audi's Homestay"
              style={{
                width: "100%",
                height: "480px",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </section>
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
            textAlign: "center",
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
            Explore Our Hospitality Portfolio
          </h2>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto 60px",
              color: "#64748b",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            Discover a glimpse of the hospitality properties managed
            by Audi's Clan and follow our journey through Instagram.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(260px,1fr))",
              gap: "24px",
            }}
          >
                        {[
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
                title: "Property Management",
                image:
                  "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
              },
              {
                title: "Investment Project",
                image:
                  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "0 15px 35px rgba(0,0,0,.12)",
                  background: "#fff",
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
                    Audi's Clan Portfolio
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://www.instagram.com/theaudisclanjogja/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "50px",
              background: "#d4af37",
              color: "#111827",
              textDecoration: "none",
              padding: "16px 36px",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            View Instagram Gallery
          </a>
        </div>
      </section>
            <section
        style={{
          background: "#0f172a",
          padding: "100px 40px",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            COMPANY HIGHLIGHTS
          </span>

          <h2
            style={{
              fontSize: "46px",
              marginTop: "20px",
              marginBottom: "24px",
            }}
          >
            Trusted Property &
            Hospitality Management
          </h2>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto 60px",
              color: "#cbd5e1",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            Audi's Clan is committed to creating sustainable value
            through professional hospitality operations, strategic
            investment, and long-term partnerships.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(240px,1fr))",
              gap: "28px",
            }}
          >
                        {[
              {
                value: "10+",
                title: "Managed Properties",
              },
              {
                value: "5",
                title: "Core Services",
              },
              {
                value: "100%",
                title: "Client Commitment",
              },
              {
                value: "24/7",
                title: "Hospitality Support",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#1e293b",
                  borderRadius: "20px",
                  padding: "40px 24px",
                  border: "1px solid rgba(212,175,55,.2)",
                }}
              >
                <h2
                  style={{
                    color: "#d4af37",
                    fontSize: "48px",
                    marginBottom: "16px",
                  }}
                >
                  {item.value}
                </h2>

                <p
                  style={{
                    color: "#e2e8f0",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
               
