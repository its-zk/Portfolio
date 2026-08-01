import { useState } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import ContactModal from "./ContactModal";
import "./styles/Contact.css";

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:its.zk2001@gmail.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                Email — its.zk2001@gmail.com
              </a>
            </p>
            <button
              className="contact-cta"
              onClick={() => setIsModalOpen(true)}
              data-cursor="disable"
            >
              Get in Touch
            </button>
            <h4>Education</h4>
            <p>
              B.S. in Software Engineering, Institute of Management Sciences — 2019–2023
            </p>
            <p>
              Peshawar, Pakistan
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="mailto:its.zk2001@gmail.com"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/zeeshan-khan/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="tel:+923355524350"
              data-cursor="disable"
              className="contact-social"
            >
              Phone <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              QA Specialist & Scrum Master <br /> <span>Zeeshan Khan</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>

      <ContactModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Contact;
