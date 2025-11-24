import React from "react";

const WhyChooseUs = () => {
    return (
        <section className="section features__v2" id="features">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div
                            className="d-lg-flex p-5 rounded-4 content"
                            data-aos="fade-in"
                            data-aos-delay={0}
                        >
                            <div className="row">
                                {/* Left Content */}
                                <div
                                    className="col-lg-5 mb-5 mb-lg-0"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    <div className="row">
                                        <div className="col-lg-11">
                                            <div className="h-100 flex-column justify-content-between d-flex">
                                                <div>
                                                    <h2 className="mb-4">Why Choose Us</h2>
                                                    <p className="mb-5">
                                                        At <strong>AZSM Enterprises</strong>, our HRMS is
                                                        built to simplify HR operations, automate payroll,
                                                        and empower your workforce. From onboarding to
                                                        performance tracking, we ensure your HR processes
                                                        are smooth, secure, and scalable — enabling your
                                                        business to grow with confidence.
                                                    </p>
                                                </div>
                                                <div className="align-self-start">
                                                    <a
                                                        className="glightbox btn btn-play d-inline-flex align-items-center gap-2"
                                                        href="#"
                                                        data-gallery="video"
                                                    >
                                                        <i className="bi bi-play-fill" /> Watch the Video
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Features */}
                                <div className="col-lg-7">
                                    <div className="row justify-content-end">
                                        <div className="col-lg-11">
                                            <div className="row">
                                                {/* Feature 1 */}
                                                <div
                                                    className="col-sm-6"
                                                    data-aos="fade-up"
                                                    data-aos-delay={0}

                                                >
                                                    <div className="bg-white shadow-sm p-3 mb-3">
                                                        <div className="icon text-center mb-4">
                                                            <i className="bi bi-people fs-4 text-primary" />
                                                        </div>
                                                        <h3 className="fs-6 fw-bold mb-3">
                                                            Employee Management
                                                        </h3>
                                                        <p>
                                                            Centralized database for employee records, profiles,
                                                            and lifecycle management.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Feature 2 */}
                                                <div
                                                    className="col-sm-6"
                                                    data-aos="fade-up"
                                                    data-aos-delay={100}
                                                >
                                                    <div className="bg-white shadow-sm p-3 mb-3">
                                                        <div className="icon text-center mb-4">
                                                            <i className="bi bi-cash-coin fs-4 text-success" />
                                                        </div>
                                                        <h3 className="fs-6 fw-bold mb-3">Payroll Automation</h3>
                                                        <p>
                                                            Error-free salary processing with compliance-ready
                                                            tax and benefits management.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Feature 3 */}
                                                <div
                                                    className="col-sm-6"
                                                    data-aos="fade-up"
                                                    data-aos-delay={200}
                                                >
                                                    <div className="bg-white shadow-sm p-3 mb-3">
                                                        <div className="icon text-center mb-4">
                                                            <i className="bi bi-calendar-check fs-4 text-warning" />
                                                        </div>
                                                        <h3 className="fs-6 fw-bold mb-3">Attendance & Leave</h3>
                                                        <p>
                                                            Simplify shift scheduling, leave approvals, and
                                                            biometric integrations.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Feature 4 */}
                                                <div
                                                    className="col-sm-6"
                                                    data-aos="fade-up"
                                                    data-aos-delay={300}
                                                >
                                                    <div className="bg-white shadow-sm p-3 mb-3">
                                                        <div className="icon text-center mb-4">
                                                            <i className="bi bi-graph-up-arrow fs-4 text-danger" />
                                                        </div>
                                                        <h3 className="fs-6 fw-bold mb-3">Analytics & Reports</h3>
                                                        <p>
                                                            Generate insights on workforce productivity, payroll
                                                            costs, and compliance status.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* End Features */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
