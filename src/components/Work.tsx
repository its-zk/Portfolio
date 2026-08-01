import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "CivicServe",
    category: "US Government Application",
    tools: "QA Testing, Compliance Testing, Cypress Automation",
    image: "/images/civicserve.svg",
    link: "https://www.civicserve.com/",
  },
  {
    title: "CAN Mobilities",
    category: "US/Saudi Healthcare & Mobility App",
    tools: "Medical App Testing, API Testing (Postman), Cross-platform QA",
    image: "/images/canmobilities.png",
    link: "https://can.co/",
    imageBg: true,
  },
  {
    title: "Mera ID",
    category: "Pakistani National Identity Platform",
    tools: "Security Testing, Identity Verification, Performance Testing",
    image: "/images/meraid.png",
    link: "https://www.meraid.pk/",
  },
  {
    title: "Upptik",
    category: "Student Platform for US Market",
    tools: "UI/UX Testing, Playwright Automation, User Flow QA",
    image: "/images/upptik.svg",
    link: "https://upptik.com/",
  },
  {
    title: "CiviqLynx",
    category: "US Government Application",
    tools: "QA Testing, Compliance Testing, Automation Testing",
    image: "/images/civiqlynx.png",
    link: "https://civiqlynx.com/",
  },
  {
    title: "DocBay",
    category: "AI Clinical Pilot",
    tools: "QA Testing, Compliance Testing, Automation Testing",
    image: "/images/docbay.png",
    link: "https://docbay.com/",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                        imageBg={project.imageBg}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
