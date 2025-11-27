import { motion } from "framer-motion";
import { useState } from "react";
import styles from "./Projects.module.css";

const projectsData = [
  {
    title: "Satellite NDVI Change Detector",
    description: "Web tool to analyze vegetation change using satellite imagery & NDVI.",
    technologies: ["JavaScript", "Google Earth Engine", "Leaflet", "Python", "NDVI"],
    purpose: "Track crop health, deforestation and vegetation loss over time using multispectral satellite data.",
    github: "https://github.com/vedikathalkar/sat-change",
    image: "/images/Sat.png",
  },
  {
    title: "Face Recognition System",
    description: "Python-based system to detect and recognize faces.",
    technologies: ["Python", "OpenCV", "NumPy"],
    purpose: "Automated identity verification using facial features.",
    github: "https://github.com/vedikathalkar/facerecognition",
    image: "/images/face-recognition.jpg",
  },
  {
    title: "Heart Disease Prediction System",
    description: "ML-based system to predict chances of heart disease using patient medical parameters.",
    technologies: ["Python", "Scikit-Learn", "Pandas", "Flask"],
    purpose: "Helps analyze risk levels and assist early preventive diagnostics using machine learning.",
    github: "https://github.com/vedikathalkar/heart-disease-ml",
    image: "/images/heart.png",
  },
];

// Animation for card entrance
const cardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
  hover: { y: -12, scale: 1.03, transition: { duration: 0.4 } },
};

export default function Projects() {
  const [flipped, setFlipped] = useState({});
  const [modalImage, setModalImage] = useState(null);

  const toggleFlip = (i) => {
    setFlipped((prev) => ({
      ...prev,
      [i]: !prev[i],
    }));
  };

  return (
    <section id="projects" className={styles.projects}>
      
      {/* Title Animation */}
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className={styles.grid}>
        {projectsData.map((project, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover="hover"
            variants={cardVariants}
            className={styles.cardWrapper}
            onClick={() => toggleFlip(i)}
          >
            {/* 3D FLIPPER */}
            <motion.div
              className={styles.flipper}
              animate={{ rotateY: flipped[i] ? 180 : 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* FRONT SIDE */}
              <div className={styles.cardFront}>
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className={styles.projectImage}
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalImage(project.image);
                    }}
                  />
                )}

                <h3>{project.title}</h3>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.techList}>
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.githubButton}
                  onClick={(e) => e.stopPropagation()}
                >
                  View on GitHub
                </a>
              </div>

              {/* BACK SIDE */}
              <div className={styles.cardBack}>
                <h4>Purpose</h4>
                <p>{project.purpose}</p>

                <button
                  className={styles.backButton}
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

      {/* IMAGE MODAL */}
      {modalImage && (
        <motion.div
          className={styles.modal}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setModalImage(null)}
        >
          <motion.img
            src={modalImage}
            alt="Project preview"
            className={styles.modalImage}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </section>
  );
}
