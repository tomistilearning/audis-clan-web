import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f8fafc",
      }}
    >
      <Navbar />

      <main
        style={{
          flex: 1,
        }}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}
