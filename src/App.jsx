import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Hero from "./components/herosection/Hero";
import Header from "./components/header/Header";
import About from "./components/aboutsection/About";
import Menu from "./components/menu/Menu";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

function App() {
  useEffect(() => {
    AOS.init({
      // Optional: Configure global settings here
      duration: 1000, // Animation duration in ms
      // once: true, // Whether animation should happen only once
    });
  }, []);
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Menu />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
