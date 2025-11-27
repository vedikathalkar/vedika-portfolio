import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";
import styles from "./Certificates.module.css";

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -15 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
  hover: { y: -15, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Certificates() {
  const [flipped, setFlipped] = useState({}); // { index: true/false }

  const certificates = [
    {
      title: "Microwave-Satellite Data Processing",
      issuer: "IIT Bombay",
      duration: "2 weeks",
      learnings: [
        "Processed microwave remote sensing datasets using Python",
  "Performed SAR / passive microwave image interpretation",
  "Applied atmospheric corrections & calibration techniques",
  "Worked with Google Earth Engine for preprocessing & analysis",
  "Understood applications of satellite data in climate & agriculture"
      ],
      pdf: "/certificates/iit-certificate.pdf",

    },
    {
  title: "Smart India Hackathon (SIH) – Internal Hackathon 2024",
  issuer: "Vidyalankar Institute of Technology | Ministry of Education, Govt. of India",
  duration: "August 2024",
  learnings: [
    "Collaborated on problem statement analysis and solution pitching",
    "Designed prototype approaches aligned with SIH problem themes",
    "Gained experience in innovation-oriented hackathon workflows"
  ],
  pdf: "/certificates/sih-certificate.pdf",
   },
   {
  title: "DBMS – Master the Fundamentals & Advanced Concepts",
  issuer: "Scaler Topics",
  duration: "74 Video Tutorials · 16 Modules · 16 Challenges",
  learnings: [
    "Designed and normalized relational database schemas (1NF–BCNF)",
    "Wrote optimized SQL queries with joins, subqueries, and aggregation",
    "Studied transactions, ACID properties, indexing & query optimization"
  ],
  pdf: "/certificates/data-certificate.pdf",
}
  ];

  const toggleFlip = (i) => {
    setFlipped((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  return (
    <section id="certificates" className={styles.certificates}>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Certificates
      </motion.h2>

      <div className={styles.grid}>
        {certificates.map((cert, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover="hover"
            variants={cardVariants}
            className={styles.cardWrapper}
          >
            {/* ---- FLIPPER ---- */}
            <motion.div
              className={styles.cardInner}
              animate={{ rotateY: flipped[i] ? 180 : 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* FRONT */}
              <div className={styles.cardFront}>
                <h3>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                <p className={styles.duration}>{cert.duration}</p>

                <div className={styles.buttonRow}>
                  <a
                    href={cert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.viewButton}
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Certificate
                  </a>

                  <button
                    className={styles.flipButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFlip(i);
                    }}
                  >
                    {flipped[i] ? "Back" : "Details"}
                  </button>
                </div>
              </div>

              {/* BACK */}
              <div className={styles.cardBack}>
                <h4>Key Learnings</h4>
                <ul className={styles.learnings}>
                  {cert.learnings.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <button
                  className={styles.flipButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFlip(i);
                  }}
                >
                  Back
                </button>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}