import { useEffect, useRef } from "react";
import styles from "./About.module.css";

export default function About() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const paragraphs = paragraphsRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add(styles.inView);
            title.classList.add(styles.visible);
            paragraphs.forEach((p, i) => {
              setTimeout(() => p.classList.add(styles.visible), i * 300);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className={styles.particles}>
        {[...Array(8)].map((_, i) => (
          <span key={i} style={{ "--i": i }} />
        ))}
      </div>

      <div className={styles.content}>
        <h2 ref={titleRef}>About Me</h2>

        <div className={styles.text}>
          <p ref={(el) => (paragraphsRef.current[0] = el)}>
            My journey in IT started with curiosity about how applications work,
            and over time I’ve built impactful projects like a{" "}
            <span>Face Recognition System</span>,{" "}
            <span>Library Management App with GUI</span>, and a{" "}
            <span>Sports Management System</span>.
          </p>

          <p ref={(el) => (paragraphsRef.current[1] = el)}>
            I love working with cutting-edge technologies such as{" "}
            <span>React</span>, <span>Python</span>, <span>SQL</span>, and{" "}
            <span>Flask</span> — constantly exploring new tools to sharpen my
            problem-solving and full-stack development skills.
          </p>

          <p ref={(el) => (paragraphsRef.current[2] = el)}>
            Outside of coding, I enjoy designing beautiful user interfaces,
            collaborating on team projects, and staying ahead of emerging trends
            in web and AI technologies.
          </p>
        </div>
      </div>
    </section>
  );
}