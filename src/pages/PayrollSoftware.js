import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import payrollHeroImg from "../assets/images/payroll-soft.png"; // Replace with a payroll-related image
import HrFaqSection from '../components/HrFaqSection';
import Ctaimg from '../assets/images/cta-img.png'
import CtaForm from '../components/CtaForm';


const faqs = [
    {
        question: "What is AZSM ENTERPRISES Payroll Software and how does it help my business?",
        answer:
            "AZSM ENTERPRISES Payroll Software is a complete payroll automation solution that simplifies salary processing, deductions, reimbursements, tax compliance, and payslip generation. It helps your organization save time, reduce manual effort, and ensure 100% accuracy in employee payments.",
    },
    {
        question: "Can I integrate AZSM ENTERPRISES Payroll Software with my existing systems?",
        answer:
            "Yes, AZSM ENTERPRISES Payroll Software offers seamless API integrations with leading HR, accounting, and attendance systems. It automatically syncs employee data, working hours, and deductions to ensure effortless payroll processing across your organization.",
    },
    {
        question: "Is my payroll data secure with AZSM ENTERPRISES?",
        answer:
            "Absolutely. AZSM ENTERPRISES employs enterprise-grade encryption, secure cloud storage, and multi-layer access controls to protect all payroll and financial data — ensuring complete confidentiality and compliance with international security standards.",
    },
    {
        question: "Can AZSM ENTERPRISES Payroll Software be customized for my organization?",
        answer:
            "Yes, AZSM ENTERPRISES Payroll Software is fully modular and customizable. You can configure salary structures, allowance types, deduction policies, and approval workflows to match your company’s specific payroll and compliance needs.",
    },
    {
        question: "Does AZSM ENTERPRISES provide training and support after deployment?",
        answer:
            "Yes. Our expert support team provides 24/7 assistance, personalized onboarding, and in-depth product training to ensure your payroll and HR teams can operate the system efficiently from day one.",
    },
    {
        question: "Is there a free trial or demo available for AZSM ENTERPRISES Payroll Software?",
        answer:
            "Of course! You can schedule a free personalized demo through our website to explore all core features and experience how AZSM ENTERPRISES Payroll Software simplifies salary management and compliance for your organization.",
    },
];



const features = [
    {
        icon: "bi-cash-coin",
        title: "Automated Salary Processing",
        desc: "Generate precise, on-time payroll with automated calculations for earnings, deductions, bonuses, and taxes.",
        delay: 100,
    },
    {
        icon: "bi-receipt-cutoff",
        title: "Payslip Generation",
        desc: "Create and share digital payslips instantly with detailed breakdowns of salary components and deductions.",
        delay: 200,
    },
    {
        icon: "bi-calculator",
        title: "Tax & Compliance Management",
        desc: "Stay compliant with statutory regulations like PF, ESI, TDS, and professional tax — auto-calculated and filed.",
        delay: 300,
    },
    {
        icon: "bi-bank",
        title: "Direct Bank Transfers",
        desc: "Disburse employee salaries directly into their bank accounts securely through integrated payment gateways.",
        delay: 400,
    },
    {
        icon: "bi-bar-chart-line",
        title: "Reports & Analytics",
        desc: "Access detailed financial reports and payroll analytics to monitor salary distribution, compliance, and trends.",
        delay: 500,
    },
    {
        icon: "bi-cloud-arrow-up",
        title: "Cloud-Based Access",
        desc: "Run your entire payroll process anytime, anywhere — securely hosted on the cloud with real-time backups.",
        delay: 600,
    },
];

const steps = [
    {
        icon: "bi-person-lines-fill",
        title: "1. Employee Data Management",
        desc: "Centralize employee salary details, benefits, and attendance records to ensure accurate payroll processing.",
        delay: 100,
    },
    {
        icon: "bi-calculator",
        title: "2. Payroll Calculation",
        desc: "Automatically calculate gross pay, deductions, bonuses, and tax liabilities with precision every month.",
        delay: 200,
    },
    {
        icon: "bi-credit-card",
        title: "3. Salary Disbursement",
        desc: "Seamlessly transfer net salaries directly to employee bank accounts using integrated payment systems.",
        delay: 300,
    },
    {
        icon: "bi-bar-chart",
        title: "4. Reporting & Compliance",
        desc: "Generate real-time reports and ensure statutory compliance with built-in PF, ESI, and TDS management.",
        delay: 400,
    },
];

const PayrollSoftware = () => {
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return (
        <div className="py-5">
            {/* Hero Section */}
            <section className="text-start pb-5" data-aos="fade-up" style={{ paddingTop: '100px' }}>
                <div className="container">
                    <div className="row align-items-center">
                        {/* Left Content */}
                        <div className="col-lg-6" data-aos="fade-right">
                            <span className="badge bg-danger-subtle text-danger px-3 py-2 mb-3 fw-semibold">
                                Payroll Software
                            </span>
                            <h2 className="fw-bold mb-3 text-dark">
                                Simplify Payroll with <span className="text-danger">AZSM Enterprises</span>
                            </h2>
                            <p className="text-muted mb-4">
                                AZSM Enterprises Payroll Software automates salary processing, tax compliance,
                                and employee payments — ensuring accuracy, efficiency, and complete peace of mind
                                for HR and finance teams.
                            </p>

                            <ul className="list-unstyled mb-4">
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    100% Accurate Salary Calculations
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Automatic Tax & Compliance Updates
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Instant Payslip & Report Generation
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Secure Cloud-Based Payroll Access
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
                            <img src={payrollHeroImg} alt="Payroll Software" className="rounded w-100" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold text-dark">
                            Why Choose <span className="text-danger">AZSM Enterprises Payroll Software?</span>
                        </h2>
                        <p className="text-muted">
                            Experience effortless payroll automation designed to meet every organization’s unique needs.
                        </p>
                    </div>

                    <div className="row g-4">
                        {features.map((item, index) => (
                            <div key={index} className="col-md-4" data-aos="zoom-in" data-aos-delay={item.delay}>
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
                            Simplified Payroll Workflow
                            <span className="text-danger"> — From Setup to Salary</span>
                        </h2>
                        <p className="text-muted">
                            Discover how AZSM Enterprises Payroll Software streamlines every stage of the payroll cycle.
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
                            Start Your Payroll Journey
                        </a>
                    </div>
                </div>
            </section>


            {/* cta section */}
            <section className="py-5">
                <div className="container">
                    <div className="row align-items-center">
                        {/* Left Side */}
                        <div className="col-md-6 mb-4">
                            <div data-aos="fade-up" className="text-start">
                                <h2 class="fw-bold mb-3 text-dark">
                                    Experience <span class="text-danger">Smart Payroll Software</span> in Action
                                </h2>
                                <p class="text-muted mb-4">
                                    Simplify salary processing, tax compliance, and employee compensation with our automated Payroll Software.
                                    Experience faster, error-free payments, transparent calculations, and seamless HR integration — all in one unified platform.
                                </p>

                                <ul class="list-unstyled mb-1">
                                    <li class="mb-2">
                                        <i class="bi fs-3 bi-cash-coin text-danger me-2"></i>
                                        Automate salary calculation, bonuses, and deductions
                                    </li>
                                    <li class="mb-2">
                                        <i class="bi fs-3 bi-file-earmark-text text-danger me-2"></i>
                                        Generate payslips and compliance reports instantly
                                    </li>
                                </ul>
                                <div className='text-center'>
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
                        <div className="col-md-6">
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
            </section>

            {/* FAQ Section */}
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
        </div>
    );
};

export default PayrollSoftware;
