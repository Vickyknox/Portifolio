import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }}
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "100px 8vw 60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "180px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            opacity: 0.018,
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          ENGINEER
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          style={{
            fontSize: "38px",
            letterSpacing: "0.25em",
            marginBottom: "28px",
          }}
        >
          ABOUT
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: false }}
          style={{
            fontSize: "20px",
            lineHeight: "1.9",
            maxWidth: "720px",
          }}
        >
          I’m a developer who enjoys building systems that feel thoughtful,
          performant, and visually calm. I care about how things work under the
          hood, but also how they feel when someone uses them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: false }}
          className="glass-inline"
          style={{
            marginTop: "48px",
            padding: "40px 44px",
            maxWidth: "620px",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.8",
              opacity: 0.85,
            }}
          >
            My work usually sits at the intersection of modern web development,
            Java-based systems, and machine learning. I enjoy turning complex
            ideas into clean, usable experiences.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: false }}
          style={{
            marginTop: "60px",
            display: "grid",
            gap: "18px",
            fontSize: "16px",
            letterSpacing: "0.05em",
          }}
        >
          <p>Building performant systems.</p>
          <p>Designing clean, motion-driven interfaces.</p>
          <p>Solving real-world technical problems.</p>
        </motion.div>
      </motion.section>

      <div className="spacer" />
    </>
  );
}
