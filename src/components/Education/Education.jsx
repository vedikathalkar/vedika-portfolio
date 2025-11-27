import React, { useEffect } from "react";
import styles from "./Education.module.css";

const Education = () => {
  useEffect(() => {
    const items = document.querySelectorAll(`.${styles.timelineItem}`);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
    return () => items.forEach((item) => observer.unobserve(item));
  }, []);

  return (
    <section id="education">
      <h2 className={styles.heading}>Education</h2>
      <div className={styles.timeline}>
        <div className={styles.timelineItem}>
          <h3>2020</h3>
          <div className={styles.card}>
            <h4>10th Board Examination</h4>
            <p>P.E.S English Medium School – 91.40%</p>
          </div>
        </div>

        <div className={styles.timelineItem}>
          <h3>2022</h3>
          <div className={styles.card}>
            <h4>12th Board Examination</h4>
            <p>Private High School – 82.40%</p>
          </div>
        </div>

        <div className={styles.timelineItem}>
          <h3>Present</h3>
          <div className={styles.card}>
            <h4>Bachelor of Technology (Information Technology)</h4>
            <p>Vidyalankar Institute of Technology – Pursuing</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
