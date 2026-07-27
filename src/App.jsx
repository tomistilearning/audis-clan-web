import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Homestay from "./pages/Homestay";
import Cabin from "./pages/Cabin";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/homestay" element={<Homestay />} />
        <Route path="/cabin" element={<Cabin />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  );
}
