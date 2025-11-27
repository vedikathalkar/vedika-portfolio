import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // Detect scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detect which section is active
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Smooth scroll behavior
  const handleClick = (e, id) => {
    e.preventDefault();
    document.querySelector(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.logo}>Vedika</div>
      <nav>
        <ul className={styles.links}>
          <li>
            <a
              href="#home"
              className={active === "home" ? styles.active : ""}
              onClick={(e) => handleClick(e, "#home")}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={active === "about" ? styles.active : ""}
              onClick={(e) => handleClick(e, "#about")}
            >
              About Me
            </a>
          </li>
          <li>
            <a
              href="#education"
              className={active === "education" ? styles.active : ""}
              onClick={(e) => handleClick(e, "#education")}
            >
              Education
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className={active === "skills" ? styles.active : ""}
              onClick={(e) => handleClick(e, "#skills")}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#certificates"
              className={active === "certificates" ? styles.active : ""}
              onClick={(e) => handleClick(e, "#certificates")}
            >
              Certificates
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={active === "projects" ? styles.active : ""}
              onClick={(e) => handleClick(e, "#projects")}
            >
              Projects
            </a>
          </li>
        </ul>
      </nav>
      <div className={styles.socials}>
        <a href="https://www.linkedin.com/in/vedika-thalkar-6bbb852a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">in</a>
        <a href="https://github.com/vedikathalkar" target="_blank" rel="noreferrer">Github</a>
      </div>
    </header>
  );
}
