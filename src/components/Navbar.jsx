import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();

  const opacity = useTransform(scrollY, [0, 120], [0, 1]);
  const blur = useTransform(scrollY, [0, 120], ["blur(0px)", "blur(10px)"]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      style={{
        opacity,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
      }}
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="cinematic-nav"
    >
      <div className="nav-inner">
        <span className="nav-logo" onClick={() => scrollTo("home")}>
          VIVEK
        </span>

        <div className="nav-links">
          <span onClick={() => scrollTo("about")}>About</span>
          <span onClick={() => scrollTo("projects")}>Projects</span>
          <span onClick={() => scrollTo("Skills")}>Skills</span>
          <span onClick={() => scrollTo("contact")}>Contact</span>
        </div>
      </div>
    </motion.nav>
  );
}
