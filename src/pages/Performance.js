import React, { useEffect } from "react";
import hrheroimg from "../assets/images/soft-perform.png";
import CtaForm from "../components/CtaForm";
import Ctaimg from "../assets/images/cta-img.png";

const faqs = [
  {
    question: "What is AZSM ENTERPRISES Performance Management Service?",
    answer:
      "AZSM ENTERPRISES Performance Management Service helps organizations continuously monitor, evaluate, and improve employee performance. It aligns individual goals with company objectives through automated appraisals, feedback cycles, and performance tracking.",
  },
  {
    question: "Can I customize performance appraisal templates?",
    answer:
      "Yes, AZSM HRMS allows you to design custom appraisal templates with rating scales, behavioral parameters, and department-specific goals — all configurable to your HR policies.",
  },
  {
    question: "Does it support goal setting and KPI tracking?",
    answer:
      "Absolutely. Managers and employees can set measurable KPIs and track progress in real time. The system automatically consolidates ratings for transparent and fair evaluations.",
  },
  {
    question: "Can employees provide feedback and self-assessments?",
    answer:
      "Yes. Employees can submit self-assessments, request feedback from peers, and participate in 360° performance reviews for holistic evaluation.",
  },
  {
    question: "Is performance data secure in the AZSM HRMS cloud?",
    answer:
      "Yes, all performance data is encrypted, securely stored on the cloud, and accessible only to authorized users, ensuring confidentiality and compliance.",
  },
  {
    question: "Can I generate performance reports for departments?",
    answer:
      "Definitely. The HRMS dashboard provides graphical and tabular reports for teams, departments, and individuals to identify high performers and training needs.",
  },
];

const features = [
  {
    icon: "bi-bar-chart-line-fill",
    title: "Goal & KPI Tracking",
    desc: "Set measurable goals, define key performance indicators, and track progress in real time across teams.",
    delay: 100,
  },
  {
    icon: "bi-people-fill",
    title: "360° Feedback System",
    desc: "Collect feedback from managers, peers, and subordinates to provide a complete and balanced performance review.",
    delay: 200,
  },
  {
    icon: "bi-award-fill",
    title: "Automated Appraisals",
    desc: "Digitize your appraisal process with customizable templates and instant performance summaries.",
    delay: 300,
  },
  {
    icon: "bi-graph-up-arrow",
    title: "Analytics & Insights",
    desc: "Gain actionable insights through detailed performance reports, trend analysis, and rating distribution charts.",
    delay: 400,
  },
  {
    icon: "bi-clipboard-data-fill",
    title: "Continuous Feedback",
    desc: "Encourage growth with regular one-on-one feedback sessions, notes, and progress tracking tools.",
    delay: 500,
  },
  {
    icon: "bi-shield-lock-fill",
    title: "Secure & Role-Based Access",
    desc: "Ensure privacy and data integrity with secure cloud storage and controlled access levels.",
    delay: 600,
  },
];

const steps = [
  {
    icon: "bi-bullseye",
    title: "1. Define Goals & KPIs",
    desc: "Set clear objectives for each employee aligned with organizational targets and measurable KPIs.",
    delay: 100,
  },
  {
    icon: "bi-chat-dots",
    title: "2. Continuous Feedback",
    desc: "Enable managers and peers to share real-time feedback, recognize achievements, and guide improvements.",
    delay: 200,
  },
  {
    icon: "bi-clipboard-check",
    title: "3. Review & Appraisal",
    desc: "Conduct transparent, data-driven performance appraisals with customizable rating and review systems.",
    delay: 300,
  },
  {
    icon: "bi-graph-up-arrow",
    title: "4. Insights & Reports",
    desc: "Generate analytics dashboards for decision-making, identifying talent, and planning future development.",
    delay: 400,
  },
];

const Performance = () => {
 

  return (
    <div className="py-5">
      {/* Hero Section */}
      <section className="text-start pb-5" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-6" data-aos="fade-right">
              <span className="badge bg-danger-subtle text-danger px-3 py-2 mb-3 fw-semibold">
                Performance Management Service
              </span>
              <h2 className="fw-bold mb-3 text-dark">
                Drive Employee Growth with{" "}
                <span className="text-danger">Performance Management</span>
              </h2>
              <p className="text-muted mb-4">
                Streamline appraisals, track goals, and empower continuous
                feedback. AZSM ENTERPRISES HRMS Performance Management helps you
                build a culture of growth and accountability.
              </p>

              <ul className="list-unstyled mb-4">
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Real-time performance tracking and insights
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Goal-based appraisals with 360° feedback
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Employee growth plans and skill development tracking
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Integrated with payroll and HR analytics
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
                alt="Performance Management HRMS"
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
              <span className="text-danger">Performance Management Service?</span>
            </h2>
            <p className="text-muted">
              Empower your teams with transparent appraisals, continuous
              feedback, and real-time insights to drive organizational success.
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
              <span className="text-danger">Performance Workflow</span>
            </h2>
            <p className="text-muted">
              From setting goals to analyzing results — manage every step of the
              performance cycle efficiently.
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
                  <span className="text-danger">Smart Performance Tracking</span>{" "}
                  in Action
                </h2>
                <p className="text-muted mb-4">
                  Evaluate employee growth, track goals, and foster a
                  performance-driven culture with AZSM ENTERPRISES HRMS.
                </p>
                <ul className="list-unstyled mb-1">
                  <li className="mb-2">
                    <i className="bi fs-3 bi-bar-chart-line-fill text-danger me-2"></i>
                    Real-time performance insights and feedback
                  </li>
                  <li className="mb-2">
                    <i className="bi fs-3 bi-award-fill text-danger me-2"></i>
                    Data-driven appraisal automation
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
              <div data-aos="fade-up" className="p-4 rounded-4  bg-white">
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
              Find quick answers to common queries about AZSM ENTERPRISES HRMS
              Performance Management Service.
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
              Still have questions about AZSM ENTERPRISES HRMS Performance
              Management Service?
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

export default Performance;
