import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import "../styles/Projects.css";
import projects from "../data/projects";

export default function Projects() {
  const [current, setCurrent] = useState(0);

  const project = projects[current];

  const nextProject = () => {
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrent((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  return (
    <motion.section
      className="projects"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      viewport={{
        once: false,
        margin: "-120px 0px -120px 0px",
      }}
    >
      {/* ---------------- Header ---------------- */}

      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        viewport={{
          once: false,
        }}
      >
        <p className="section-tag">PROJECTS</p>

        <p className="section-description">
          Real-world projects spanning full-stack development, Java, and AI.
        </p>
      </motion.div>

      {/* ---------------- Showcase ---------------- */}

      <div className="project-showcase">
        <div className="project-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              className="project-content-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.4,
              }}
            >
              {/* LEFT */}

              <div className="project-left">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    className="project-index"
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                    }}
                    animate={{
                      opacity: 0.05,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: 0.45,
                    }}
                  >
                    {String(current + 1).padStart(2, "0")}
                  </motion.div>
                </AnimatePresence>

                <motion.img
                  key={project.image}
                  src={project.image}
                  alt={project.title}
                  initial={{
                    x: 60,
                    opacity: 0,
                    scale: 0.96,
                  }}
                  animate={{
                    x: 0,
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    x: -60,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                />
              </div>

              {/* RIGHT */}

              <div className="project-right">
                <motion.h3
                  initial={{
                    y: 30,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.2,
                    duration: 0.5,
                  }}
                >
                  {project.title}
                </motion.h3>

                <motion.h4
                  initial={{
                    y: 25,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.3,
                    duration: 0.5,
                  }}
                >
                  {project.subtitle}
                </motion.h4>

                <motion.p
                  initial={{
                    y: 20,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.4,
                    duration: 0.5,
                  }}
                >
                  {project.description}
                </motion.p>

                {/* Tech Stack */}

                <div className="project-tech">
                  {project.tech.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.5 + index * 0.1,
                        duration: 0.4,
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Buttons */}

                <motion.div
                  className="project-links"
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.9,
                    duration: 0.5,
                  }}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Source
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Preview
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ---------------- Navigation ---------------- */}

        <motion.div
          className="project-navigation"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.6,
          }}
        >
          <button onClick={prevProject}>← Previous</button>

          <div className="navigation-divider" />

          <button onClick={nextProject}>Next →</button>
        </motion.div>
      </div>
    </motion.section>
  );
}
