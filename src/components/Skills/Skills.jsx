import { useEffect, useRef } from "react";
import "./Skills.css";

export default function Skills() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  // Scroll-triggered animations (title glow + section reveal)
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("in-view");
          title.classList.add("in-view");
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    );

    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  // Force progress bar animation by setting width via inline style after mount
  useEffect(() => {
    const progressBars = document.querySelectorAll(".progress-bar span");
    progressBars.forEach((bar) => {
      const width = bar.style.width;
      bar.style.width = "0%";
      // Trigger reflow
      void bar.offsetWidth;
      bar.style.width = width;
    });
  }, []);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      {/* Floating background particles */}
      <div className="floating-particles">
        {[...Array(6)].map((_, i) => (
          <span key={i} style={{ "--delay": `${i * 1.5}s` }} />
        ))}
      </div>

      <h2 className="section-title" ref={titleRef}>
        SKILLS
      </h2>

      {/* Hard Skills */}
      <div className="skills-category">
        <h3 className="skills-subtitle">Hard Skills</h3>
        <p>Technologies and tools I master to build powerful, scalable solutions.</p>

        <div className="skills-grid">
          <div className="skill-card">
            <h4>React</h4>
            <div className="progress-bar">
              <span style={{ width: "85%" }}></span>
            </div>
            <p>85%</p>
          </div>

          <div className="skill-card">
            <h4>Python</h4>
            <div className="progress-bar">
              <span style={{ width: "90%" }}></span>
            </div>
            <p>90%</p>
          </div>

          <div className="skill-card">
            <h4>Flask</h4>
            <div className="progress-bar">
              <span style={{ width: "80%" }}></span>
            </div>
            <p>80%</p>
          </div>

          <div className="skill-card">
            <h4>SQL</h4>
            <div className="progress-bar">
              <span style={{ width: "75%" }}></span>
            </div>
            <p>75%</p>
          </div>

          <div className="skill-card">
            <h4>HTML & CSS</h4>
            <div className="progress-bar">
              <span style={{ width: "95%" }}></span>
            </div>
            <p>95%</p>
          </div>

          <div className="skill-card">
            <h4>JavaScript</h4>
            <div className="progress-bar">
              <span style={{ width: "88%" }}></span>
            </div>
            <p>88%</p>
          </div>
        </div>
      </div>

      {/* Soft Skills */}
      <div className="skills-category">
        <h3 className="skills-subtitle">Soft Skills</h3>
        <p>Personal qualities that drive collaboration, innovation, and success.</p>

        <div className="soft-skills-grid">
          <span className="soft-skill">Problem Solving</span>
          <span className="soft-skill">Teamwork</span>
          <span className="soft-skill">Adaptability</span>
          <span className="soft-skill">Creativity</span>
          <span className="soft-skill">Time Management</span>
          <span className="soft-skill">Communication</span>
        </div>
      </div>
    </section>
  );
}