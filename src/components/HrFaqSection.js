import React, { useEffect } from "react";

const HrFaqSection = () => {
 

  const faqs = [
    {
      question: "What is AZSM ENTERPRISES HR Software and how does it help my business?",
      answer:
        "AZSM ENTERPRISES HR Software is a powerful all-in-one human resource management solution that automates employee onboarding, payroll, attendance, performance tracking, and compliance. It helps your organization save time, reduce manual errors, and increase overall workforce productivity.",
    },
    {
      question: "Can I integrate AZSM ENTERPRISES HR Software with my existing systems?",
      answer:
        "Yes, AZSM ENTERPRISES HR Software offers seamless API integrations with leading platforms — including biometric attendance systems, payroll gateways, and accounting tools — ensuring smooth data synchronization across all HR functions.",
    },
    {
      question: "Is my employee data secure with AZSM ENTERPRISES?",
      answer:
        "Absolutely. AZSM ENTERPRISES employs enterprise-grade encryption, secure cloud storage, and role-based access controls to ensure your HR data remains safe, private, and compliant with international security standards.",
    },
    {
      question: "Can AZSM ENTERPRISES HR Software be customized for my organization?",
      answer:
        "Yes, the software is fully modular and customizable. You can tailor modules, workflows, reports, and access levels to match your organization’s policies, structure, and scale of operations.",
    },
    {
      question: "Does AZSM ENTERPRISES provide training and support after deployment?",
      answer:
        "Yes. Our expert support team offers 24/7 assistance, personalized product demos, and hands-on training sessions to ensure your HR team can use the system confidently and efficiently.",
    },
    {
      question: "Is there a free trial or demo available for AZSM ENTERPRISES HR Software?",
      answer:
        "Of course! You can book a free personalized demo directly from our website to explore all the key features and see how AZSM ENTERPRISES HR Software simplifies HR operations for your business.",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold text-dark">
            Frequently <span className="text-danger"> Asked Questions</span>
          </h2>
          <p className="text-muted">
            Find quick answers to common queries about AZSM ENTERPRISES HR Software.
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

        <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="600">
          <p className="mb-3 fw-semibold text-dark">
            Still have questions about AZSM ENTERPRISES HR Software?
          </p>
          <a href="#contact" className="btn btn-danger rounded-pill px-4">
            <i className="bi bi-chat-dots-fill me-2"></i> Contact AZSM ENTERPRISES Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default HrFaqSection;
