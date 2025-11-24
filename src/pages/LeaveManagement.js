import React from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import hrheroimg from "../assets/images/pro-leave.png";
import CtaForm from '../components/CtaForm';
import Ctaimg from '../assets/images/cta-img.png';

const faqs = [
    {
        question: "What is AZSM ENTERPRISES Leave Management Service?",
        answer:
            "AZSM ENTERPRISES Leave Management Service is a complete cloud-based solution that automates employee leave requests, approvals, and balance tracking. It helps organizations maintain accurate attendance records while ensuring transparency and compliance.",
    },
    {
        question: "How does AZSM Leave Management simplify HR operations?",
        answer:
            "Our Leave Management system eliminates manual leave tracking by automating workflows — from employee requests to manager approvals and payroll sync. This saves time, reduces errors, and improves overall workforce productivity.",
    },
    {
        question: "Can I customize leave policies for different departments?",
        answer:
            "Yes. AZSM ENTERPRISES allows you to define multiple leave types, rules, and approval hierarchies based on departments, employee roles, or branch locations, ensuring flexibility for every organization.",
    },
    {
        question: "Is the Leave Management Service cloud-based and secure?",
        answer:
            "Absolutely. The platform is hosted on a secure cloud infrastructure with encrypted data storage and access control. You can safely manage employee records from anywhere, anytime, without compromising data privacy.",
    },
    {
        question: "Does AZSM ENTERPRISES provide onboarding and support?",
        answer:
            "Yes. Our dedicated team provides complete onboarding, setup assistance, and ongoing technical support to ensure a smooth transition and continued success for your HR operations.",
    },
    {
        question: "Can employees and managers access the system remotely?",
        answer:
            "Yes. Both employees and managers can access the Leave Management portal securely through any device — desktop, tablet, or mobile — for quick leave applications and approvals on the go.",
    },
];


const features = [
    {
        icon: "bi-calendar-check",
        title: "Automated Leave Tracking",
        desc: "Track and manage all types of leaves — annual, sick, or compensatory — automatically without manual spreadsheets.",
        delay: 100,
    },
    {
        icon: "bi-diagram-3",
        title: "Multi-Level Approval Workflow",
        desc: "Configure custom approval hierarchies to ensure leave requests follow proper managerial or HR review paths.",
        delay: 200,
    },
    {
        icon: "bi-laptop",
        title: "Employee Self-Service Portal",
        desc: "Allow employees to apply for leave, view balances, and track approval status in real-time from any device.",
        delay: 300,
    },
    {
        icon: "bi-shield-check",
        title: "Compliance & Transparency",
        desc: "Maintain accurate leave records with policy adherence, audit trails, and transparent leave history for each employee.",
        delay: 400,
    },
    {
        icon: "bi-bar-chart-line",
        title: "Analytics & Leave Insights",
        desc: "Access visual dashboards to analyze absence patterns, leave utilization, and workforce availability trends.",
        delay: 500,
    },
    {
        icon: "bi-cloud-arrow-down",
        title: "Cloud-Based Access",
        desc: "Access and manage all leave data securely from anywhere, ensuring business continuity and operational ease.",
        delay: 600,
    },
];

const steps = [
    {
        icon: "bi-person-plus",
        title: "1. Leave Policy Setup",
        desc: "Define flexible leave types, accrual policies, and holiday calendars — customized to your organization’s structure.",
        delay: 100,
    },
    {
        icon: "bi-calendar2-check",
        title: "2. Smart Leave Application",
        desc: "Employees can request leave online with real-time balance checks and automatic notifications to managers.",
        delay: 200,
    },
    {
        icon: "bi-person-check",
        title: "3. Manager Approval & Tracking",
        desc: "Supervisors review, approve, or reject requests instantly, ensuring no workflow delays and complete visibility.",
        delay: 300,
    },
    {
        icon: "bi-graph-up",
        title: "4. Real-Time Reports & Insights",
        desc: "Generate insightful reports to track leave trends, absenteeism, and productivity impact with easy data exports.",
        delay: 400,
    },
];

const LeaveManagement = () => {
    return (
        <div className="py-5">
            {/* Hero Section */}
            <section
                className="text-start pb-5"
                data-aos="fade-up"
                style={{ paddingTop: '100px' }}
            >
                <div className="container">
                    <div className="row align-items-center">
                        {/* Left Content */}
                        <div className="col-lg-6" data-aos="fade-right">
                            <span className="badge bg-danger-subtle text-danger px-3 py-2 mb-3 fw-semibold">
                                Leave Management
                            </span>
                            <h2 className="fw-bold mb-3 text-dark">
                                Smart, Simplified & Scalable{" "}
                                <span className="text-danger">Leave Management </span>
                            </h2>
                            <p className="text-muted mb-4">
                                Streamline employee leave requests, approvals, and tracking
                                with an intelligent leave management system that eliminates
                                manual processes and ensures complete transparency and compliance.
                            </p>

                            <ul className="list-unstyled mb-4">
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Automate leave requests and approval workflows
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Track leave balances and ensure compliance in real-time
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Empower employees with self-service leave tools
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Gain actionable insights with detailed leave reports
                                </li>
                            </ul>

                            <a href="#" className="btn btn-danger px-4 py-2 rounded-pill me-2">
                                Get Started
                            </a>
                            <a href="#" className="btn btn-outline-dark px-4 py-2 rounded-pill">
                                Learn More
                            </a>
                        </div>

                        {/* Right Image */}
                        <div className="col-lg-6 text-center mt-4 mt-lg-0" data-aos="fade-left">
                            <img
                                src={hrheroimg}
                                alt="Leave Management Software"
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
                            Why Choose Our{" "}
                            <span className="text-danger">Leave Management Software?</span>
                        </h2>
                        <p className="text-muted">
                            Simplify leave administration and improve workforce planning with automation and accuracy.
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
                                        <i className={`bi p-2 bg-danger text-white rounded fs-5 ${item.icon}`}></i>
                                    </div>
                                    <h5 className="fw-semibold mb-2">{item.title}</h5>
                                    <p className="text-muted mb-0">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-5" style={{ backgroundColor: '#b21b1026' }}>
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold text-dark">
                            Simplified Leave Workflow{" "}
                            <span className="text-danger">From Request to Approval</span>
                        </h2>
                        <p className="text-muted">
                            Discover how our intelligent system transforms manual leave processes into an automated, error-free experience.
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
                                <div className="card border-0 shadow-sm h-100 text-center p-4 rounded-4 transition-all hover-scale">
                                    <div className="mb-3 text-danger fs-1">
                                        <i className={`bi fs-3 ${step.icon}`}></i>
                                    </div>
                                    <h5 className="fw-semibold">{step.title}</h5>
                                    <p className="text-muted small">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="500">
                        <a href="#demo" className="btn btn-danger btn-lg rounded-pill px-4">
                            <i className="bi bi-lightning-charge-fill me-2"></i>
                            Get Started Instantly
                        </a>
                    </div>
                </div>
            </section>



            {/* CTA Section */}
            <section className="py-5 ">
                <div className="container">
                    <div className="row align-items-center">
                        {/* Left Side */}
                        <div className="col-md-6 mb-4">
                            <div data-aos="fade-up" className="text-start">
                                <h2 className="fw-bold mb-3 text-dark">
                                    Experience <span className="text-danger">Smart Leave Management</span> in Action
                                </h2>
                                <p className="text-muted mb-4">
                                    Simplify your organization's leave process with automation, transparency, and instant approvals — ensuring every employee request is managed efficiently.
                                </p>
                                <ul className="list-unstyled mb-1">
                                    <li className="mb-2">
                                        <i className="bi fs-3 bi-calendar-check text-danger me-2"></i>
                                        Instant leave requests and approval tracking
                                    </li>
                                    <li className="mb-2">
                                        <i className="bi fs-3 bi-shield-check text-danger me-2"></i>
                                        Compliance-friendly and policy-based automation
                                    </li>
                                </ul>
                                <div className="text-center">
                                    <img
                                        src={Ctaimg}
                                        alt="CTA visual"
                                        className="img-fluid rounded-4 shadow-sm"
                                        style={{ width: '60%' }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="col-md-6" id="demo">
                            <div
                                data-aos="fade-up"
                                className="p-4 rounded-4  bg-white"
                            >
                                <div data-aos="fade-up" className="p-4 rounded-4 shadow bg-white" style={{ borderTop: '10px solid #f81001' }}>
                                    <h4 className="fw-bold mb-3 text-center">
                                        Fill Details for Guided Trial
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
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold text-dark">
                            Frequently <span className="text-danger">Asked Questions</span>
                        </h2>
                        <p className="text-muted">
                            Find quick answers to common queries about AZSM ENTERPRISES Leave Management Service.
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
                                        className={`accordion-button fw-semibold ${index !== 0 ? "collapsed" : ""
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
                                    className={`accordion-collapse collapse ${index === 0 ? "show" : ""
                                        }`}
                                    aria-labelledby={`heading${index}`}
                                    data-bs-parent="#faqAccordion"
                                >
                                    <div className="accordion-body text-muted">{item.answer}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="600">
                        <p className="mb-3 fw-semibold text-dark">
                            Still have questions about AZSM ENTERPRISES Leave Management Service?
                        </p>
                        <a href="#demo" className="btn btn-danger rounded-pill px-4">
                            <i className="bi bi-chat-dots-fill me-2"></i> Contact AZSM ENTERPRISES Team
                        </a>
                    </div>
                </div>
            </section>


        </div>
    );
};

export default LeaveManagement;
