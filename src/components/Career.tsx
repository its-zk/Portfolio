import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software QA Engineer & Scrum Master</h4>
                <h5>ProductBox</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Led product management initiatives while conducting manual and automated testing using Cypress and Playwright to ensure robust user interfaces and functionality. Performed comprehensive backend testing with Postman to validate API performance and reliability. Executed load testing using Artillery and JMeter to assess system scalability and performance under high-traffic conditions. Developed foundational expertise in penetration testing to identify and mitigate security vulnerabilities. Served as Scrum Master, managing multiple projects and cross-functional teams to ensure structured sprint execution and timely delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
