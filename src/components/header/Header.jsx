import { useState, useEffect } from "react";

import { Navbar, Nav, Container } from "react-bootstrap";
import styles from "./Header.module.css";

import logo from "../../images/logo.png";

export default function Header() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  //hande scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["hero", "about", "menu", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  //   scroll to current section
  function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`${styles.navbar} ${scrolled ? "shadow" : ""}`}
    >
      <Container>
        {/* Mobile: Logo on left, Toggle on right */}
        <div className="d-flex w-100 align-items-center justify-content-between d-lg-none">
          <a href="#hero" className="d-flex align-items-center">
            <img src={logo} height={70} width={100} alt="logo" />
          </a>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className={styles.customToggler}
          />
        </div>

        {/* Desktop: Logo on left, Nav on right */}

        {/*
          The Navbar.Brand component automatically handles the logo and branding.
          It is hidden on mobile (d-none) and shown on desktop (d-lg-flex).
        */}
        <Navbar.Brand href="#hero" className="d-none d-lg-flex">
          <img src={logo} height={70} width={100} alt="logo" />
        </Navbar.Brand>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {" "}
            {/* This pushes the nav to the right */}
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "hero" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("hero")}
            >
              Home
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "about" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("about")}
            >
              About
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "menu" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("menu")}
            >
              Menu
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "contact" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
