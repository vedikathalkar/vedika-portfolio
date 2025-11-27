import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      
      {/* Name centered */}
      <div className={styles.centerTop}>© 2025 Vedika Thalkar</div>

      <div className={styles.bottomRow}>
        
        {/* Left Side */}
        <div className={styles.left}>
          <p>📞 +91 72768 22529</p>
        </div>

        {/* Right Side */}
        <div className={styles.right}>
          <a 
            href="https://www.linkedin.com/in/vedika-thalkar-6bbb852a7"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a 
            href="https://github.com/vedikathalkar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

      </div>
    </footer>
  );
}
