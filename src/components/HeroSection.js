import React from "react";
import heroimg from "../assets/images/hero-img-1-min.jpg";
import cardtemimg from "../assets/images/card-expenses.png";
import { TypeAnimation } from "react-type-animation";

const HeroSection = () => {
  return (
    <section className="hero__v6 section" id="home">
      <div className="container">
        <div className="row">
          {/* Left Content */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="row">
              <div className="col-lg-11">
                <span
                  className="hero-subtitle text-uppercase"
                  data-aos="fade-up"
                  data-aos-delay={0}
                >
                  AZSM Enterprises
                </span>
                <h1
                  className="hero-title mb-3"
                  data-aos="fade-up"
                  data-aos-delay={100}
                >
                  Smart, Simplified &amp; Scalable HRMS Solutions
                </h1>

                {/* Type Animation */}
                <TypeAnimation className="text-st fw-bold"
                  sequence={[
                    "Automate Payroll Effortlessly",
                    1500,
                    "Streamline Employee Management",
                    1500,
                    "Simplify Attendance & Leave Tracking",
                    1500,
                    "Empower Your Workforce with HR Tech",
                    1500,
                  ]}
                  wrapper="span"
                  speed={50}
                  style={{ fontSize: "1.6em", display: "inline-block" }}
                  repeat={Infinity}
                />

                <p
                  className="hero-description mb-4 mb-lg-5"
                  data-aos="fade-up"
                  data-aos-delay={200}
                >
                  At <strong>AZSM Enterprises</strong>, we provide a complete
                  Human Resource Management System designed to reduce manual
                  effort, enhance productivity, and ensure a seamless employee
                  experience — from recruitment to retirement.
                </p>

                {/* Feature Points */}
                <div className="row">
                  <div className="col-6 col-md-6 col-lg-6 mb-2">
                    <ul className="list-unstyled">
                      <li className="d-flex align-items-center mb-2">
                        <i className="bi bi-speedometer2 text-primary me-2" />
                        <strong className="small">No feature gating</strong>
                      </li>
                      <li className="d-flex align-items-center mb-2">
                        <i className="bi bi-rocket text-success me-2" />
                        <strong className="small">
                          Fast onboarding &amp; support
                        </strong>
                      </li>
                    </ul>
                  </div>
                  <div className="col-6 col-md-6 col-lg-6 mb-2">
                    <ul className="list-unstyled">
                      <li className="d-flex align-items-center mb-2">
                        <i className="bi bi-unlock text-warning me-2" />
                        <strong className="small">No lock-ins</strong>
                      </li>
                      <li className="d-flex align-items-center mb-2">
                        <i className="bi bi-cash-stack text-danger me-2" />
                        <strong className="small">
                          Full refund if you are not happy
                        </strong>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* CTA */}
                <div
                  className="cta d-flex gap-2 mb-4 mb-lg-5"
                  data-aos="fade-up"
                  data-aos-delay={300}
                >
                  <a className="btn btn-primary" href="#contact">
                    Book a Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6">
            <div className="hero-img position-relative">
              <img
                className="img-card img-fluid"
                src={cardtemimg}
                alt="HRMS Card"
                data-aos="fade-down"
                data-aos-delay={600}
              />
              <img
                className="img-main img-fluid rounded-4"
                src={heroimg}
                alt="HRMS Solution"
                data-aos="fade-in"
                data-aos-delay={500}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
