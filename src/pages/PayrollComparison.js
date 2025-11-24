import React, { useEffect } from "react";
import CtaForm from "../components/CtaForm";
import compareImg from "../assets/images/zaho-img.png";
import ctaImg from "../assets/images/cta-img.png";

const PayrollComparison = () => {
 
  return (
    <div className="py-5" >
      {/* ============ HERO SECTION ============ */}
      <section className="pb-5" id="hero" style={{ paddingTop: '100px' }}>
        <div className="container">
          <div className="row align-items-center">
            {/* Text */}
            <div className="col-lg-6" data-aos="fade-right">
              <span className="badge bg-danger-subtle text-danger px-3 py-2 mb-3 fw-semibold">
                Payroll Comparison Service
              </span>
              <h1 className="fw-bold mb-3 text-dark">
                Craze <span className="text-danger">vs Zoho Payroll</span>
              </h1>
              <p className="text-muted mb-4 fs-5">
                Compare how <strong>AZSM ENTERPRISES Payroll Service</strong> offers
                unmatched automation, compliance, and human support — far beyond traditional payroll software.
              </p>

              <ul className="list-unstyled mb-4">
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Fully managed payroll & compliance
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  Expert-led salary & tax management
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger me-2"></i>
                  HR-integrated, cloud-enabled automation
                </li>
              </ul>

              <div className="mt-3">
                <a href="#compare" className="btn btn-danger rounded-pill px-4 me-3">
                  Compare Now
                </a>
                <a href="#demo" className="btn btn-outline-dark rounded-pill px-4">
                  Book Free Demo
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <img
                src={compareImg}
                alt="Payroll Comparison"
                className="img-fluid rounded-4 shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ COMPARISON TABLE ============ */}
      <section className="py-5" id="compare">
        <div className="container" data-aos="fade-up">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-dark">
              Feature Comparison:{" "}
              <span className="text-danger">AZSM Payroll vs Zoho Payroll</span>
            </h2>
            <p className="text-muted">
              Understand how AZSM ENTERPRISES delivers real value with expert-led payroll management.
            </p>
          </div>

          <div className="table-responsive shadow-sm rounded-4" data-aos="zoom-in">
            <table className="table table-striped align-middle text-center">
              <thead className="table-danger">
                <tr>
                  <th>Feature</th>
                  <th>AZSM ENTERPRISES Payroll</th>
                  <th>Zoho Payroll</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="fw-semibold">Payroll Handling</td>
                  <td>Managed by AZSM Payroll Experts</td>
                  <td>Self-service by user</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Compliance Filing</td>
                  <td>Automated PF, ESI, TDS submission</td>
                  <td>Manual process</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Leave Integration</td>
                  <td>Integrated with HRMS Leave Management</td>
                  <td>Limited</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Support</td>
                  <td>Dedicated Payroll Specialist</td>
                  <td>Email-only support</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Setup & Onboarding</td>
                  <td>1–2 days</td>
                  <td>5–7 days</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Data Security</td>
                  <td>Fully encrypted, secure access</td>
                  <td>Standard encryption</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Pricing Model</td>
                  <td>Flexible service-based</td>
                  <td>Subscription model</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-5 bg-light border-top border-bottom">
        <div className="container" data-aos="fade-up">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-dark">
              Why Choose{" "}
              <span className="text-danger">AZSM Payroll Service?</span>
            </h2>
            <p className="text-muted">
              We go beyond payroll software — offering a full-service solution backed by human expertise.
            </p>
          </div>

          <div className="row g-4">
            {[
              {
                icon: "bi-person-gear",
                title: "Managed by Payroll Experts",
                desc: "Get real human specialists to process your payroll accurately and on time.",
              },
              {
                icon: "bi-calendar-check",
                title: "Integrated Attendance & Leave",
                desc: "Seamlessly linked with HRMS attendance and leave tracking systems.",
              },
              {
                icon: "bi-shield-lock",
                title: "Data Security First",
                desc: "All payroll data is encrypted and securely stored on the cloud.",
              },
              {
                icon: "bi-lightning-charge",
                title: "Instant Setup",
                desc: "Quick onboarding and same-week payroll implementation.",
              },
              {
                icon: "bi-people-fill",
                title: "Dedicated Relationship Manager",
                desc: "Enjoy priority support through phone, chat, or WhatsApp.",
              },
              {
                icon: "bi-bar-chart-line",
                title: "Smart Reports & Analytics",
                desc: "Access employee cost, salary trends, and compliance dashboards anytime.",
              },
            ].map((item, i) => (
              <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="p-4 bg-white rounded-4 shadow-sm text-center h-100">
                  <div className="mb-3">
                    <i className={`bi ${item.icon} fs-2 text-danger`}></i>
                  </div>
                  <h5 className="fw-semibold mb-2">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-5" id="demo">
        <div className="container">
          <div className="row align-items-center">
            {/* Left */}
            <div className="col-md-6 mb-4" data-aos="fade-right">
              <h2 className="fw-bold mb-3 text-dark">
                Experience{" "}
                <span className="text-danger">Next-Gen Payroll Efficiency</span>{" "}
                with AZSM ENTERPRISES
              </h2>
              <p className="text-muted mb-4">
                Automate your salary, compliance, and reporting — all managed by experts, not just software.
              </p>

              <ul className="list-unstyled mb-4">
                <li className="mb-2">
                  <i className="bi bi-calendar-check text-danger me-2 fs-5"></i>
                  Quick onboarding & payroll setup
                </li>
                <li className="mb-2">
                  <i className="bi bi-shield-lock text-danger me-2 fs-5"></i>
                  Fully compliant and secure processing
                </li>
              </ul>

              <img
                src={ctaImg}
                alt="Payroll CTA"
                className="img-fluid rounded-4 shadow-sm"
                style={{ width: "75%" }}
              />
            </div>

            {/* Right */}
            <div className="col-md-6" data-aos="fade-left">
              <div className="p-4 rounded-4 shadow bg-white" style={{ borderTop: "10px solid #f81001" }}>
                <h4 className="fw-bold mb-3 text-center">Get a Free Payroll Consultation</h4>
                <hr />
                <CtaForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ SECTION ============ */}
      <section className="py-5 bg-light border-top" id="faq">
        <div className="container" data-aos="fade-up">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-dark">
              Frequently <span className="text-danger">Asked Questions</span>
            </h2>
            <p className="text-muted">
              Everything you need to know before switching to AZSM Payroll.
            </p>
          </div>

          <div className="accordion" id="faqAccordion">
            {[
              {
                q: "What makes AZSM Payroll different from Zoho Payroll?",
                a: "AZSM is a managed payroll service — our experts handle salary, taxes, and compliance, unlike Zoho which is DIY software.",
              },
              {
                q: "Do you offer HRMS integration?",
                a: "Yes, AZSM Payroll connects directly with HRMS modules like leave, attendance, and employee master data.",
              },
              {
                q: "Can small businesses use AZSM Payroll?",
                a: "Absolutely. Our plans are flexible and ideal for startups, SMEs, and enterprises.",
              },
              {
                q: "Is my payroll data secure?",
                a: "Yes. All data is encrypted, stored on secure servers, and access is role-based only.",
              },
            ].map((faq, i) => (
              <div className="accordion-item border-0 shadow-sm mb-3 rounded-3" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <h2 className="accordion-header" id={`heading${i}`}>
                  <button
                    className={`accordion-button fw-semibold ${i !== 0 ? "collapsed" : ""}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${i}`}
                    aria-expanded={i === 0 ? "true" : "false"}
                  >
                    <i className="bi bi-question-circle text-danger me-2"></i>
                    {faq.q}
                  </button>
                </h2>
                <div
                  id={`collapse${i}`}
                  className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`}
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body text-muted">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PayrollComparison;
