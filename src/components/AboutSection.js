import React from "react";
import aboutImg from "../assets/images/abt-hr.png";


const AboutSection = () => {
  return (
    <section className="about__v4 section" id="about">
      <div className="container">
        <div className="row">
          {/* Content Section */}
          <div className="col-md-6 order-md-2">
            <div className="row justify-content-end">
              <div className="col-md-11 mb-4 mb-md-0">
                <span
                  className="subtitle text-uppercase mb-3"
                  data-aos="fade-up"
                  data-aos-delay={0}
                >
                  About Us
                </span>
                <h2 className="mb-4" data-aos="fade-up" data-aos-delay={100}>
                  Transforming Human Resource Management with Scalable,
                  Simplified & Secure HRMS Solutions
                </h2>
                <div data-aos="fade-up" data-aos-delay={200}>
                  <p>
                    At <strong>AZSM Enterprises</strong>, we are redefining the
                    way businesses manage their workforce. Our Human Resource
                    Management System (HRMS) is designed to simplify payroll,
                    streamline employee management, and deliver actionable
                    insights.
                  </p>
                  <p>
                    With user-friendly dashboards, automated workflows, and
                    cloud-based security, our platform empowers organizations of
                    all sizes to focus on growth while we take care of HR
                    complexities.
                  </p>
                </div>
                <h4
                  className="small fw-bold mt-4 mb-3"
                  data-aos="fade-up"
                  data-aos-delay={300}
                >
                  Our Core Values
                </h4>
                <ul
                  className="d-flex flex-row flex-wrap list-unstyled gap-3 features"
                  data-aos="fade-up"
                  data-aos-delay={400}
                >
                  <li className="d-flex align-items-center gap-2">
                    <span className="icon rounded-circle text-center">
                      <i className="bi bi-check" />
                    </span>
                    <span className="text">Innovation in HR Tech</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <span className="icon rounded-circle text-center">
                      <i className="bi bi-check" />
                    </span>
                    <span className="text">Data Security & Compliance</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <span className="icon rounded-circle text-center">
                      <i className="bi bi-check" />
                    </span>
                    <span className="text">Employee-Centric Approach</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <span className="icon rounded-circle text-center">
                      <i className="bi bi-check" />
                    </span>
                    <span className="text">Transparency & Trust</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <span className="icon rounded-circle text-center">
                      <i className="bi bi-check" />
                    </span>
                    <span className="text">Efficiency & Growth</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Image & Mission Section */}
          <div className="col-md-6">
            <div className="img-wrap position-relative">
              <img
                className="img-fluid rounded-4"
                src={aboutImg}
                alt="HRMS About"
                data-aos="fade-up"
                data-aos-delay={0}
              />
              <div
                className="mission-statement p-4 rounded-4 d-flex gap-4 bg-light"
                data-aos="fade-up"
                data-aos-delay={100}
              > 
                <div className="mission-icon text-center rounded-circle bg-primary">
                  <i className="bi bi-lightbulb fs-4 st-text" />
                </div>
                <div>
                  <h3 className="text-uppercase fw-bold text-st fs-5">Our Mission</h3>
                  <p className="fs-5 mb-0 text-black">
                    To empower businesses with smart HRMS tools that simplify HR
                    operations, enhance employee experiences, and ensure
                    organizational efficiency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
