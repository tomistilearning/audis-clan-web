import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          background: "#ffffff",
        }}
      >
        {children}
      </main>

      <Footer />
    </>
  );
}
