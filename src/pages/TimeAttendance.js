import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import hrheroimg from "../assets/images/soft-atte.png";
import CtaForm from '../components/CtaForm';
import Ctaimg from "../assets/images/cta-img.png"

const faqs = [
    {
        question: "What is AZSM ENTERPRISES Time & Attendance Service?",
        answer:
            "AZSM ENTERPRISES Time & Attendance Service is a comprehensive cloud-based solution that automates employee attendance tracking, biometric integration, and real-time workforce monitoring. It ensures accurate time records and helps organizations improve productivity and compliance.",
    },
    {
        question: "How does the Time & Attendance Service improve HR efficiency?",
        answer:
            "Our service eliminates manual attendance tracking by integrating biometric systems, access cards, and online attendance logs. HR teams can instantly view attendance, manage shifts, and sync data directly with payroll, saving hours of manual work.",
    },
    {
        question: "Can I integrate biometric or RFID devices with AZSM HRMS?",
        answer:
            "Yes. AZSM ENTERPRISES HRMS supports seamless integration with biometric devices, RFID scanners, and geo-tagged mobile attendance — ensuring accurate and tamper-proof attendance data.",
    },
    {
        question: "Is the Time & Attendance data secure and cloud-based?",
        answer:
            "Absolutely. All data is encrypted and stored on secure cloud servers. With multi-layer access controls, you can manage attendance data from anywhere without compromising on data safety or privacy.",
    },
    {
        question: "Does AZSM ENTERPRISES provide setup and onboarding support?",
        answer:
            "Yes. Our dedicated onboarding team helps you integrate your existing hardware and set up attendance rules, shift patterns, and reports so your organization can get started immediately.",
    },
    {
        question: "Can employees and managers access attendance remotely?",
        answer:
            "Yes. Both employees and managers can view attendance logs, check-in/out records, and leave summaries from desktop or mobile devices in real time.",
    },
];

const features = [
    {
        icon: "bi-fingerprint",
        title: "Biometric Integration",
        desc: "Seamlessly connect fingerprint or face-recognition devices for accurate and real-time attendance capture.",
        delay: 100,
    },
    {
        icon: "bi-clock-history",
        title: "Automated Shift Scheduling",
        desc: "Easily manage rotating or fixed shifts with automatic roster generation and instant notifications.",
        delay: 200,
    },
    {
        icon: "bi-laptop",
        title: "Employee Self-Service Portal",
        desc: "Enable employees to view attendance records, request corrections, and monitor late/early entries on any device.",
        delay: 300,
    },
    {
        icon: "bi-bar-chart-line",
        title: "Analytics & Reports",
        desc: "Access visual dashboards that track attendance trends, punctuality, and overtime insights.",
        delay: 400,
    },
    {
        icon: "bi-geo-alt-fill",
        title: "Geo-Tagged Attendance",
        desc: "Empower remote teams with location-based check-ins and mobile attendance logging with real-time GPS validation.",
        delay: 500,
    },
    {
        icon: "bi-shield-lock",
        title: "Data Security & Compliance",
        desc: "All records are securely stored and compliant with labor regulations and corporate policies.",
        delay: 600,
    },
];

const steps = [
    {
        icon: "bi-fingerprint",
        title: "1. Biometric & Device Setup",
        desc: "Integrate biometric or smart devices with your HRMS and define employee-wise access and shift rules.",
        delay: 100,
    },
    {
        icon: "bi-clock",
        title: "2. Real-Time Attendance Capture",
        desc: "Capture check-in/check-out records automatically and sync them with cloud-based attendance logs.",
        delay: 200,
    },
    {
        icon: "bi-person-check",
        title: "3. Smart Review & Approvals",
        desc: "Supervisors can verify or adjust records, manage exceptions, and approve overtime requests instantly.",
        delay: 300,
    },
    {
        icon: "bi-graph-up",
        title: "4. Insightful Reports & Payroll Sync",
        desc: "Generate attendance reports, analyze productivity trends, and seamlessly sync data to payroll.",
        delay: 400,
    },
];

const TimeAttendance = () => {
    useEffect(() => {
        AOS.init({ duration: 800 });
    }, []);

    return (
        <div className="py-5">

            {/* Hero Section */}
            <section className="text-start pb-5" style={{ paddingTop: '100px' }}>
                <div className="container">
                    <div className="row align-items-center">
                        {/* Left Content */}
                        <div className="col-lg-6" data-aos="fade-right">
                            <span className="badge bg-danger-subtle text-danger px-3 py-2 mb-3 fw-semibold">
                                Time & Attendance Service
                            </span>
                            <h2 className="fw-bold mb-3 text-dark">
                                Smart, Accurate & Seamless{" "}
                                <span className="text-danger">Time & Attendance</span> Management
                            </h2>
                            <p className="text-muted mb-4">
                                Simplify employee time tracking, automate shift management, and ensure
                                100% accuracy in attendance reporting — powered by AZSM ENTERPRISES HRMS.
                            </p>

                            <ul className="list-unstyled mb-4">
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Real-time biometric or mobile attendance capture
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Automated shift, overtime, and absence tracking
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Instant reports and payroll-ready data exports
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Cloud-based, secure, and scalable HR solution
                                </li>
                            </ul>

                            <a href="#demo" className="btn btn-danger px-4 py-2 rounded-pill me-2">
                                Get Started
                            </a>
                            <a href="#faq" className="btn btn-outline-dark px-4 py-2 rounded-pill">
                                Learn More
                            </a>
                        </div>

                        {/* Right Image */}
                        <div className="col-lg-6 text-center mt-4 mt-lg-0" data-aos="fade-left">
                            <img
                                src={hrheroimg}
                                alt="Time and Attendance HRMS"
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
                            <span className="text-danger">Time & Attendance Service?</span>
                        </h2>
                        <p className="text-muted">
                            Automate time tracking and eliminate manual errors with smart, secure, and efficient workforce management tools.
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

            {/* Workflow Section */}
            <section className="py-5" style={{ backgroundColor: '#b21b1026' }}>
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold text-dark">
                            Simplified{" "}
                            <span className="text-danger">Time & Attendance Workflow</span>
                        </h2>
                        <p className="text-muted">
                            Transform manual attendance processes into a smart, automated, and transparent workflow.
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

                    <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="500">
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
                                    <span className="text-danger">Smart Attendance Automation</span> in Action
                                </h2>
                                <p className="text-muted mb-4">
                                    Automate attendance tracking, eliminate manual errors, and gain total visibility into your workforce — all from a single dashboard.
                                </p>
                                <ul className="list-unstyled mb-1">
                                    <li className="mb-2">
                                        <i className="bi fs-3 bi-fingerprint text-danger me-2"></i>
                                        Biometric and cloud-based access integration
                                    </li>
                                    <li className="mb-2">
                                        <i className="bi fs-3 bi-clock-history text-danger me-2"></i>
                                        Real-time reports and automated payroll sync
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

                        {/* Right Side Form */}
                        <div className="col-md-6" id="demo">
                            <div
                                data-aos="fade-up"
                                className="p-4 rounded-4  bg-white"
                            >
                                <div
                                    className="p-4 rounded-4 shadow bg-white"
                                    style={{ borderTop: '10px solid #f81001' }}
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
                            Find quick answers to common queries about AZSM ENTERPRISES HRMS Time & Attendance Service.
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
                                        className={`accordion-button fw-semibold ${index !== 0 ? "collapsed" : ""}`}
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
                                    className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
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
                            Still have questions about AZSM ENTERPRISES HRMS Time & Attendance Service?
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

export default TimeAttendance;
