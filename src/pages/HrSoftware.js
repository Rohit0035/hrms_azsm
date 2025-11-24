import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import hrheroimg from "../assets/images/pro-h-hr.png"
import HrFaqSection from '../components/HrFaqSection';
import CtaForm from '../components/CtaForm';
import Ctaimg from '../assets/images/cta-img.png'

const features = [
    {
        icon: "bi-person-check",
        title: "Employee Self-Service",
        desc: "Enable employees to update personal details, view payslips, and apply for leaves with ease.",
        delay: 100,
    },
    {
        icon: "bi-speedometer2",
        title: "Performance Dashboard",
        desc: "Track goals, measure KPIs, and monitor performance metrics in real-time.",
        delay: 200,
    },
    {
        icon: "bi-clock-history",
        title: "Time & Attendance",
        desc: "Automate attendance tracking with biometric, GPS, or manual entry options.",
        delay: 300,
    },
    {
        icon: "bi-shield-lock",
        title: "Secure & Compliant",
        desc: "Protect sensitive HR data with encrypted access and role-based permissions.",
        delay: 400,
    },
    {
        icon: "bi-graph-up-arrow",
        title: "Analytics & Insights",
        desc: "Gain actionable insights through intelligent HR analytics and visual reports.",
        delay: 500,
    },
    {
        icon: "bi-cloud-arrow-down",
        title: "Cloud-Based Access",
        desc: "Access HR operations anytime, anywhere, with a secure cloud-based platform.",
        delay: 600,
    },
];
const steps = [
    {
        icon: "bi-people",
        title: "1. Employee Onboarding",
        desc: "Streamline new hire onboarding with automated document verification, digital forms, and welcome kits — saving HR countless hours.",
        delay: 100,
    },
    {
        icon: "bi-calendar-check",
        title: "2. Attendance & Leave Tracking",
        desc: "Monitor attendance in real-time using smart integrations — biometric, GPS, or cloud-based punch-ins, all synced seamlessly.",
        delay: 200,
    },
    {
        icon: "bi-cash-coin",
        title: "3. Payroll Automation",
        desc: "Generate error-free payslips, automate tax deductions, and ensure compliance with one click — fast, accurate, and secure.",
        delay: 300,
    },
    {
        icon: "bi-bar-chart-line",
        title: "4. Performance & Analytics",
        desc: "Visualize employee performance, set goals, and make data-driven HR decisions using insightful dashboards and reports.",
        delay: 400,
    },
];

const HrSoftware = () => {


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
                                HR Software
                            </span>
                            <h2 className="fw-bold mb-3 text-dark">
                                Smart, Simplified & Scalable <span className="text-danger">HR Management Software</span>
                            </h2>
                            <p className="text-muted mb-4">
                                Empower your organization with an all-in-one Human Resource Management System that automates
                                payroll, attendance, performance tracking, and compliance — ensuring smoother operations and
                                happier employees.
                            </p>

                            <ul className="list-unstyled mb-4">
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Automate employee onboarding & records
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Manage payroll, leave, and attendance effortlessly
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Real-time performance and goal tracking
                                </li>
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-danger me-2"></i>
                                    Secure data with role-based access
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
                                alt="HR Software"
                                className="rounded  w-100"
                            />
                        </div>

                    </div>
                </div>
            </section>


            {/* section2  */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold text-dark">
                            Why Choose Our
                            <span className="text-danger"> HR Management Software?</span>
                        </h2>
                        <p className="text-muted">
                            Empower your HR team with automation, accuracy, and efficiency across every process.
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
                                        <i className={`bi p-2 bg-danger text-white rounded  fs-5 ${item.icon}`}></i>
                                    </div>
                                    <h5 className="fw-semibold mb-2">{item.title}</h5>
                                    <p className="text-muted mb-0">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-5" style={{ backgroundColor: '#b21b1026' }}>
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold text-dark">
                            Simplified HR Workflow
                            <span className="text-danger"> From Hire to Inspire</span>
                        </h2>
                        <p className="text-muted">
                            Discover how our intelligent system transforms manual HR processes into an automated, data-driven experience.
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

            {/* cta section */}
            <section className="py-5">
                <div className="container">
                    <div className="row align-items-center">
                        {/* Left Side */}
                        <div className="col-md-6 mb-4">
                            <div data-aos="fade-up" className="text-start">
                                <h2 className="fw-bold mb-3 text-dark">
                                    Experience <span className="text-danger">Smart HR Software</span> in Action
                                </h2>
                                <p className="text-muted mb-4">
                                    Automate HR tasks, boost employee engagement, and experience seamless onboarding to payroll — all in one powerful platform.
                                </p>
                                <ul className="list-unstyled mb-1">
                                    <li className="mb-2">
                                        <i class="bi fs-3 bi-calendar-check text-danger me-2"></i>

                                        Secure & reliable cloud-based access
                                    </li>
                                    <li className="mb-2">
                                        <i class="bi fs-3 bi-calendar-check text-danger me-2"></i>
                                        Easy setup and onboarding support
                                    </li>
                                </ul>
                                <div className='text-center'>
                                    <img
                                        src={Ctaimg}
                                        alt="CTA visual"
                                        className="img-fluid rounded-4 shadow-sm"
                                        style={{width:'60%'}}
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

            <HrFaqSection />
        </div>
    );
};

export default HrSoftware;
