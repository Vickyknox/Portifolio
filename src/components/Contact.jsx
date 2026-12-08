import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../styles/Contact.css";

export default function Contact() {
  return (
    <section className="contact-section">
      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false }}
        className="contact-header"
      >
        <p className="contact-tag">CONTACT</p>

        <h2>Let's Build Something Great Together</h2>

        <p>
          Have a project, an opportunity, or just want to say hello? I'd love to
          hear from you.
        </p>
      </motion.div>

      {/* Contact Card */}

      <motion.div
        className="contact-grid"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false }}
      >
        <div className="contact-box">
          <FaEnvelope className="contact-icon" />

          <h4>Email</h4>

          <p>vivek2004rotta@gmail.com</p>
        </div>

        <div className="contact-box">
          <FaPhoneAlt className="contact-icon" />

          <h4>Phone</h4>

          <p>+91 93912 19943</p>
        </div>

        <div className="contact-box">
          <FaMapMarkerAlt className="contact-icon" />

          <h4>Location</h4>

          <p>Andhra Pradesh, India</p>
        </div>
      </motion.div>

      <div className="contact-buttons">
        <a href="https://github.com/Vickyknox" target="_blank" rel="noreferrer">
          <FaGithub />
          GitHub Profile
        </a>

        <a href="https://www.linkedin.com/in/vivek-rotta-3720b6266/" target="_blank" rel="noreferrer">
          <FaLinkedin />
          LinkedIn Profile
        </a>
      </div>

      {/* Footer */}

      <motion.div
        className="portfolio-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.7 }}
        transition={{ delay: 0.4 }}
      >
        {/* Designed & Developed by Vivek Rotta */}
      </motion.div>
    </section>
  );
}
