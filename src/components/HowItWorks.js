import React from "react";
import linimg from "../assets/images/arch-line.svg"

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Sign Up",
      description:
        "Create your account on AZSM HRMS with just a few details. Get started in minutes with a secure setup.",
      line: linimg,
    },
    {
      id: 2,
      title: "Set Up Company Profile",
      description:
        "Add company details, employee data, and organizational structure to personalize the platform.",
      line: linimg,
    },
    {
      id: 3,
      title: "Explore HRMS Features",
      description:
        "Manage payroll, attendance, leave requests, and performance tracking — all from a unified dashboard.",
      line: linimg,
    },
    {
      id: 4,
      title: "Empower Your Workforce",
      description:
        "Provide employees with self-service tools, insights, and support to boost productivity and engagement.",
    },
  ];

  return (
    <section className="section howitworks__v1" id="how-it-works">
      <div className="container">
        {/* Section Heading */}
        <div className="row mb-5">
          <div className="col-md-6 text-center mx-auto">
            <span
              className="subtitle text-uppercase mb-3"
              data-aos="fade-up"
              data-aos-delay={0}
            >
              How It Works
            </span>
            <h2 data-aos="fade-up" data-aos-delay={100}>
              Simplifying HR in Four Easy Steps
            </h2>
            <p data-aos="fade-up" data-aos-delay={200}>
              AZSM HRMS is designed to make managing your workforce seamless.
              Follow these simple steps to transform your HR operations.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="row g-md-5">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={index * 600}
            >
              <div
                className={`step-card ${
                  step.id % 2 === 0 ? "reverse" : ""
                } text-center h-100 d-flex flex-column justify-content-start position-relative`}
              >
                {/* Arch line except last */}
                {step.line && (
                  <div data-aos="fade-right" data-aos-delay={500 + index * 600}>
                    <img
                      className={`arch-line ${step.id % 2 === 0 ? "reverse" : ""}`}
                      src={linimg}
                      alt="arch-line"
                    />
                  </div>
                )}

                <span className="step-number rounded-circle text-center fw-bold mb-5 mx-auto">
                  {step.id}
                </span>
                <div>
                  <h3 className="fs-5 mb-4">{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
