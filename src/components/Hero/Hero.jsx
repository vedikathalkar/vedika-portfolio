import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      {/* LEFT SIDE */}
      <div className={styles.left}></div>

      {/* RIGHT SIDE */}
      <div className={styles.right}>
        <h1 className={styles.name}>
          VEDIKA <br /> THALKAR
        </h1>

        <h2 className={styles.role}>INFORMATION TECHNOLOGY STUDENT</h2>

        <p className={styles.desc}>
          I’m currently pursuing a Bachelor’s degree in Information Technology
          at Vidyalankar Institute of Technology. My journey in tech has been a
          balance between curiosity and problem-solving, where every challenge
          teaches me something new. Through projects and learning, I’ve not only
          built technical skills but also discovered how much I enjoy creating
          solutions that connect ideas with real-world impact.
        </p>

        <a href="#projects" className={styles.btn}>
          GET TO KNOW MY WORK
        </a>
      </div>
    </section>
  );
}
