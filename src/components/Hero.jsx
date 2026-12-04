import { motion, useScroll, useTransform } from "framer-motion";

import profile from "src/assets/Profile.webp";

import RoleSlider from "./RoleSlider";
import FloatingSkills from "./FloatingSkills";

import { FaBriefcase, FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";

import "../styles/Hero.css";

export default function Hero() {
  const { scrollYProgress } = useScroll();

  const leftY = useTransform(scrollYProgress, [0, 0.3], [0, -70]);

  const rightY = useTransform(scrollYProgress, [0, 0.3], [0, -45]);

  const glowOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <>
      <section className="hero">
        {/* Background Glow */}

        <motion.div
          className="hero-background-glow"
          style={{
            opacity: glowOpacity,
          }}
        />

        {/* ================= LEFT ================= */}

        <motion.div
          className="hero-left"
          style={{ y: leftY }}
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
        >
          <motion.p
            className="hero-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.55, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 0.8,
            }}
          >
            HELLO, I'M
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 1,
            }}
          >
            VIVEK
          </motion.h1>

          <RoleSlider />

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.82, y: 0 }}
            transition={{
              delay: 0.45,
              duration: 0.9,
            }}
          >
            Software Engineer passionate about building scalable Java
            applications, modern web experiences, and AI-powered solutions. I
            enjoy transforming complex ideas into clean, intuitive, and
            impactful software.
          </motion.p>

          {/* Buttons */}

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.6,
              duration: 0.8,
            }}
          >
            <button
              className="hero-btn hero-btn-primary"
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Projects
            </button>

            <a
              href="/resume.pdf"
              download
              className="hero-btn hero-btn-secondary"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Floating Skills */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.85,
              duration: 0.8,
            }}
          >
            <FloatingSkills />
          </motion.div>
        </motion.div>

        {/* ================= RIGHT ================= */}

        <motion.div
          className="hero-right"
          style={{ y: rightY }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.4,
            ease: "easeOut",
          }}
        >
          <div className="orbit-container">
            {/* Orbit Ring */}
            <div className="orbit-ring orbit-ring-1"></div>
            <div className="orbit-ring orbit-ring-2"></div>

            {/* Floating Particles */}
            <div className="orbit-dot dot-1"></div>
            <div className="orbit-dot dot-2"></div>
            <div className="orbit-dot dot-3"></div>

            <div className="image-wrapper">
              <div className="image-frame"></div>

              <div className="image-glow-strong" />

              <img
                src={profile}
                alt="Vivek"
                className="hero-image"
                draggable="false"
              />
            </div>
          </div>
          <motion.div
            className="hero-card work-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.2,
              duration: 0.8,
            }}
          >
            <div className="hero-card-icon">
              <FaBriefcase />
            </div>

            <div className="hero-card-content">
              <h4>Open to Work</h4>

              <p>Full Stack Developer</p>

              <p>Java Developer</p>

              <p>Machine Learning Engineer</p>
            </div>
          </motion.div>
          <motion.div
            className="hero-card location-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 1.45,
              duration: 0.8,
            }}
          >
            <div className="hero-card-icon">
              <FaMapMarkerAlt />
            </div>

            <div className="hero-card-content">
              <h4>Based in India</h4>

              <p>Hyderabad</p>

              <p>Open to Remote</p>

              <p>& On-site Roles</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <div className="spacer" />
    </>
  );
}
