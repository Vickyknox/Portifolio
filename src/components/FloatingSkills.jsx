import "../styles/FloatingSkills.css";

import {
  FaJava,
  FaReact,
  FaPython,
  FaGitAlt,
  FaGlobe,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
} from "react-icons/si";

import { LuBrain } from "react-icons/lu";

const skills = [
  {
    name: "Java",
    icon: <FaJava />,
    className: "java",
  },
  {
    name: "React",
    icon: <FaReact />,
    className: "react",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot />,
    className: "spring",
  },
  {
    name: "Python",
    icon: <FaPython />,
    className: "python",
  },
  {
    name: "Machine Learning",
    icon: <LuBrain />,
    className: "ml",
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
    className: "mysql",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    className: "git",
  },
  {
    name: "REST API",
    icon: <FaGlobe />,
    className: "api",
  },
];

export default function FloatingSkills() {
  return (
    <div className="floating-skills">
      {skills.map((skill, index) => (
        <div
          key={skill.name}
          className={`skill-card ${skill.className} skill-${index + 1}`}
        >
          <div className="skill-icon">{skill.icon}</div>

          <span className="skill-name">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}