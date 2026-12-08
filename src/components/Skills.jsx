import { motion, useScroll, useTransform } from "framer-motion";
import "../styles/FloatingSkills.css";
import { useRef } from "react";

import {
  FaJava,
  FaReact,
  FaPython,
  FaGitAlt,
  FaGlobe,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import { SiSpringboot, SiMysql, SiJavascript } from "react-icons/si";

import { LuBrain } from "react-icons/lu";

const skillGroups = [
  {
    title: "Programming Languages",
    subtitle: "Building logic and solving problems",
    icon: <FaJava />,
    skills: [
      { name: "Java", icon: <FaJava />, className: "java" },
      { name: "Python", icon: <FaPython />, className: "python" },
    ],
  },
  {
    title: "Frontend Development",
    subtitle: "Creating modern and responsive user interfaces",
    icon: <FaReact />,
    skills: [
      { name: "HTML", icon: <FaHtml5 />, className: "html" },
      { name: "CSS", icon: <FaCss3Alt />, className: "css" },
      { name: "JavaScript", icon: <SiJavascript />, className: "javascript" },
      { name: "React", icon: <FaReact />, className: "react" },
    ],
  },
  {
    title: "Backend Development",
    subtitle: "Building application services",
    icon: <SiSpringboot />,
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot />, className: "spring" },
      { name: "REST API", icon: <FaGlobe />, className: "api" },
    ],
  },
  {
    title: "Database & Tools",
    subtitle: "Managing data and development workflow",
    icon: <SiMysql />,
    skills: [
      { name: "MySQL", icon: <SiMysql />, className: "mysql" },
      { name: "Git", icon: <FaGitAlt />, className: "git" },
    ],
  },
  {
    title: "AI & Machine Learning",
    subtitle: "Exploring intelligent solutions",
    icon: <LuBrain />,
    skills: [{ name: "Machine Learning", icon: <LuBrain />, className: "ml" }],
  },
];

export default function FloatingSkills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="skills-tag">MY TECH STACK</span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I use to turn ideas into
            practical digital solutions.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-category-card"
              key={group.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {group.icon}
                </div>

                <div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                </div>
              </div>

              <div className="category-skills">
                {group.skills.map((skill) => (
                  <motion.div
                    className={`technology-item ${skill.className}`}
                    key={skill.name}
                    whileHover={{ y: -5, scale: 1.04 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="technology-icon">
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}