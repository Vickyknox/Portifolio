import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Web Developer",
  "Java Developer",
  "Machine Learning Engineer",
  "Problem Solver",
];

export default function RoleSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "14px",
        marginTop: "18px",
        height: "40px",
      }}
    >
      <span
        style={{
          fontSize: "20px",
          lineHeight: "1",
          opacity: 0.7,
          whiteSpace: "nowrap",
        }}
      >
        I am a
      </span>

      <div
        style={{
          position: "relative",
          height: "40px",
          width: "380px",
          overflow: "hidden",
        }}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.span
            key={roles[index]}
            className="role-highlight"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              display: "block",
              fontSize: "28px",
              fontWeight: 600,
              lineHeight: "40px",
              whiteSpace: "nowrap",
              color: "#7c7cff",
            }}
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
