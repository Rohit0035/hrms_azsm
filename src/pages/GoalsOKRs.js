import React from "react";
import hrheroimg from "../assets/images/pro-h-hr.png";
import CtaForm from "../components/CtaForm";
import Ctaimg from "../assets/images/cta-img.png";

const faqs = [
  {
    question: "What is AZSM ENTERPRISES Goals & OKRs Service?",
    answer:
      "AZSM ENTERPRISES Goals & OKRs Service helps organizations define, align, and track business objectives at every level. It ensures that teams stay focused on measurable goals that contribute directly to organizational success.",
  },
  {
    question: "How does this service align employee goals with company objectives?",
    answer:
      "Our Goals & OKRs system cascades company objectives down to departments and individual employees, ensuring every effort contributes to larger business outcomes and strategic alignment.",
  },
  {
    question: "Can I track goal progress in real-time?",
    answer:
      "Yes, AZSM ENTERPRISES provides real-time tracking dashboards for OKRs. Managers and employees can view progress, update milestones, and analyze performance metrics instantly.",
  },
  {
    question: "Is it possible to integrate Goals & OKRs with performance reviews?",
    answer:
      "Absolutely. The Goals & OKRs Service connects seamlessly with performance evaluations, allowing appraisals to reflect goal completion and measurable outcomes.",
  },
  {
    question: "Can employees and teams set shared OKRs?",
    answer:
      "Yes. Teams can collaborate on shared OKRs to encourage cross-functional alignment, accountability, and transparent progress tracking.",
  },
  {
    question: "Does AZSM ENTERPRISES provide goal-setting support?",
    answer:
      "Yes. Our experts assist organizations in designing OKR frameworks, defining measurable metrics, and establishing review cycles that fit your culture and business model.",
  },
];

const features = [
  {
    icon: "bi-bullseye",
    title: "OKR Alignment",
    desc: "Connect individual and team goals with company-wide strategic objectives for unified growth.",
    delay: 100,
  },
  {
    icon: "bi-flag-fill",
    title: "Goal Progress Tracking",
    desc: "Monitor real-time goal completion rates and identify blockers before they impact performance.",
    delay: 200,
  },
  {
    icon: "bi-graph-up-arrow",
    title: "Performance Insights",
    desc: "Access visual dashboards that highlight achievements, trends, and goal attainment ratios.",
    delay: 300,
  },
  {
    icon: "bi-chat-dots-fill",
    title: "Feedback Integration",
    desc: "Encourage transparent communication with continuous feedback linked directly to OKRs.",
    delay: 400,
  },
  {
    icon: "bi-calendar-check",
    title: "Periodic Reviews",
    desc: "Set review cycles for quarterly or monthly OKRs and ensure consistent performance tracking.",
    delay: 500,
  },
  {
    icon: "bi-shield-lock",
    title: "Secure Cloud Platform",
    desc: "All goal and performance data are encrypted and securely stored on AZSM’s cloud network.",
    delay: 600,
  },
];

const steps = [
  {
    icon: "bi-bullseye",
    title: "1. Define OKRs",
    desc: "Set clear objectives and measurable key results that align with company vision and targets.",
    delay: 100,
  },
  {
    icon: "bi-diagram-3",
    title: "2. Assign & Cascade Goals",
    desc: "Distribute objectives across teams and individuals to ensure company-wide alignment.",
    delay: 200,
  },
  {
    icon: "bi-activity",
    title: "3. Track Progress",
    desc: "Monitor ongoing performance, update progress, and visualize completion rates in real-time.",
    delay: 300,
  },
  {
    icon: "bi-bar-chart-line",
    title: "4. Evaluate & Improve",
    desc: "Review results, analyze performance trends, and refine OKRs for the next cycle.",
    delay: 400,
  },
];

const GoalsOKRs = () => {
  return (
    <div className="py-5">
      {/* Hero Section */}
      <section className="text-start pb-5" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-6" data-aos="fade-right">
              <span className="badge bg-danger-subtle text-danger px-3 py-2 mb-3 fw-semibold">
                Goals & OKRs Service
              </span>
              <h2 className="fw-bold mb-3 text-dark">
                Align, Track & Achieve with{" "}
                <span className="text-danger">Goals & OKRs</span>
              </h2>
              <p className="text-muted mb-4">
                AZSM ENTERPRISES HRMS Goals & OKRs Service helps businesses set
                measurable goals, monitor progress, and drive accountability
                across every level of the organization.
              </p>

              <ul className="list-unstyled mb-4">
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Define and align organizational OKRs effortlessly
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Track progress with real-time visual dashboards
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Encourage collaboration through shared objectives
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Improve productivity with continuous performance reviews
                </li>
              </ul>

              <a
                href="#demo"
                className="btn btn-danger px-4 py-2 rounded-pill me-2"
              >
                Get Started
              </a>
              <a
                href="#faq"
                className="btn btn-outline-dark px-4 py-2 rounded-pill"
              >
                Learn More
              </a>
            </div>

            {/* Right Image */}
            <div
              className="col-lg-6 text-center mt-4 mt-lg-0"
              data-aos="fade-left"
            >
              <img
                src={hrheroimg}
                alt="Goals and OKRs Management"
                className="rounded w-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold text-dark">
              Why Choose{" "}
              <span className="text-danger">Goals & OKRs Service?</span>
            </h2>
            <p className="text-muted">
              Empower your teams to focus on what truly matters with structured
              goal-setting, transparent progress tracking, and actionable
              insights.
            </p>
          </div>

          <div className="row g-4">
            {features.map((item, index) => (
              <div
                key={index}
                className="col-md-4"
                data-aos="zoom-in"
                data-aos-delay={item.delay}
              >
                <div className="p-4 h-100 bg-white shadow-sm rounded-3 text-center">
                  <div className="mb-3 text-primary fs-1">
                    <i
                      className={`bi p-2 bg-danger text-white rounded fs-5 ${item.icon}`}
                    ></i>
                  </div>
                  <h5 className="fw-semibold mb-2">{item.title}</h5>
                  <p className="text-muted mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-5" style={{ backgroundColor: "#b21b1026" }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold text-dark">
              Streamlined{" "}
              <span className="text-danger">Goals & OKRs Workflow</span>
            </h2>
            <p className="text-muted">
              A step-by-step process to plan, execute, and review organizational
              performance effectively.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            {steps.map((step, index) => (
              <div
                key={index}
                className="col-md-6 col-lg-3"
                data-aos="fade-up"
                data-aos-delay={step.delay}
              >
                <div className="card border-0 shadow-sm h-100 text-center p-4 rounded-4">
                  <div className="mb-3 text-danger fs-1">
                    <i className={`bi fs-3 ${step.icon}`}></i>
                  </div>
                  <h5 className="fw-semibold">{step.title}</h5>
                  <p className="text-muted small">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="text-center mt-5"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <a href="#demo" className="btn btn-danger btn-lg rounded-pill px-4">
              <i className="bi bi-lightning-charge-fill me-2"></i>
              Try Demo Now
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side */}
            <div className="col-md-6 mb-4">
              <div data-aos="fade-up" className="text-start">
                <h2 className="fw-bold mb-3 text-dark">
                  Experience{" "}
                  <span className="text-danger">
                    Goal-Driven Success
                  </span>{" "}
                  with AZSM ENTERPRISES
                </h2>
                <p className="text-muted mb-4">
                  Empower your workforce to stay focused, aligned, and
                  performance-ready. Our Goals & OKRs service turns strategy
                  into measurable action.
                </p>
                <ul className="list-unstyled mb-1">
                  <li className="mb-2">
                    <i className="bi fs-3 bi-bullseye text-danger me-2"></i>
                    Align company and team objectives seamlessly
                  </li>
                  <li className="mb-2">
                    <i className="bi fs-3 bi-bar-chart-line text-danger me-2"></i>
                    Monitor outcomes through real-time analytics
                  </li>
                </ul>
                <div className="text-center">
                  <img
                    src={Ctaimg}
                    alt="CTA visual"
                    className="img-fluid rounded-4 shadow-sm"
                    style={{ width: "60%" }}
                  />
                </div>
              </div>
            </div>

            {/* Right Side Form */}
            <div className="col-md-6" id="demo">
              <div data-aos="fade-up" className="">
                <div
                  className="p-4 rounded-4 shadow bg-white"
                  style={{ borderTop: "10px solid #f81001" }}
                >
                  <h4 className="fw-bold mb-3 text-center">
                    Fill Details for Free Demo
                  </h4>
                  <hr />
                  <CtaForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-light" id="faq">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold text-dark">
              Frequently <span className="text-danger">Asked Questions</span>
            </h2>
            <p className="text-muted">
              Get quick answers about AZSM ENTERPRISES HRMS Goals & OKRs Service.
            </p>
          </div>

          <div className="accordion" id="faqAccordion">
            {faqs.map((item, index) => (
              <div
                className="accordion-item border-0 shadow-sm mb-2 rounded-3"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                key={index}
              >
                <h2 className="accordion-header" id={`heading${index}`}>
                  <button
                    className={`accordion-button fw-semibold ${
                      index !== 0 ? "collapsed" : ""
                    }`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${index}`}
                    aria-expanded={index === 0 ? "true" : "false"}
                    aria-controls={`collapse${index}`}
                  >
                    <i className="bi bi-question-circle me-2 text-primary"></i>
                    {item.question}
                  </button>
                </h2>
                <div
                  id={`collapse${index}`}
                  className={`accordion-collapse collapse ${
                    index === 0 ? "show" : ""
                  }`}
                  aria-labelledby={`heading${index}`}
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body text-muted">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="text-center mt-5"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <p className="mb-3 fw-semibold text-dark">
              Still have questions about AZSM ENTERPRISES HRMS Goals & OKRs Service?
            </p>
            <a href="#demo" className="btn btn-danger rounded-pill px-4">
              <i className="bi bi-chat-dots-fill me-2"></i> Contact AZSM
              ENTERPRISES Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GoalsOKRs;
