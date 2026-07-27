export default function About() {
  return (
    <section
      style={{
        padding: "120px 60px",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "20px",
          }}
        >
          About Audi's Clan
        </h2>

        <p
          style={{
            fontSize: "22px",
            color: "#555555",
            lineHeight: "1.8",
            maxWidth: "700px",
            marginBottom: "40px",
          }}
        >
          Audi's Clan is a diversified business group focused on hospitality,
          property development, and long-term investment opportunities across
          Indonesia.
        </p>

        <div
          style={{
            display: "flex",
            gap: "40px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flex: "2",
            }}
          >
            <h3>Our Vision</h3>

            <p>
              To become Indonesia's trusted hospitality and property investment
              company.
            </p>
          </div>

          <div
            style={{
              flex: "1",
              background: "#f8fafc",
              padding: "24px",
              borderRadius: "12px",
            }}
          >
            <h3>Company Highlights</h3>

            <ul>
              <li>Hospitality Management</li>
              <li>Property Development</li>
              <li>Investment Opportunities</li>
              <li>Professional Team</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
