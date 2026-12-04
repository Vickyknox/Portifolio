import { motion } from "framer-motion";

const skills = [
  "Java",
  "React",
  "Machine Learning",
  "Computer Vision",
  "Python",
  "UI Design"
];

const Skills = () => {
  return (
    <section className="h-screen flex items-center justify-center">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass px-8 py-6 text-center"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
