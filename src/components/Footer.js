
import React from 'react';
import Logo from "../assets/images/logo/logo.png"

const Footer = () => {
    return (
        <footer className="footer pt-5 pb-5">
            <div className="container">
                <div className="row mb-5 pb-4">
                    <div className="col-md-7">
                        <h2 className="fs-5">Join our newsletter</h2>
                        <p>
                            Stay updated with our latest templates and offers—join our newsletter
                            today!
                        </p>
                    </div>
                    <div className="col-md-5">
                        <form className="d-flex gap-2">
                            <input
                                className="form-control"
                                type="email"
                                placeholder="Email your email"
                                required=""
                            />
                            <button className="btn btn-primary fs-6" type="submit">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
                <div className="row justify-content-between mb-5 g-xl-5">
                    <div className="col-md-4 mb-5 mb-lg-0">
                        <img
                            src={Logo}
                            alt="hrm-img"
                            className="mb-2"
                            width="80px"
                        />
                        <h3 className="mb-3">About</h3>
                        <p className="mb-4">
                            At AZSM Enterprises, we provide a complete Human Resource Management System designed to reduce manual effort, enhance productivity, and ensure a seamless employee experience — from recruitment to retirement.
                        </p>
                    </div>
                    <div className="col-md-7">
                        <div className="row g-2">
                            <div className="col-md-6 col-lg-4 mb-4 mb-lg-0">
                                <h3 className="mb-3">Quick Links</h3>
                                <ul className="list-unstyled">
                                    <li>
                                        <a href="/">Home</a>
                                    </li>
                                    <li>
                                        <a href="/about">About Us</a>
                                    </li>
                                    <li>
                                        <a href="/payroll-comparison">Compare</a>
                                    </li>
                                    {/* <li>
                                        <a href="#">Pricing</a>
                                    </li> */}
                                    <li>
                                        <a href="/contact">Contact Us</a>
                                    </li>
                                </ul>
                            </div>
                            <div className="col-md-6 col-lg-4 mb-4 mb-lg-0">
                                <h3 className="mb-3">Products</h3>
                                <ul className="list-unstyled">
                                    <li>
                                        <a href="/hr-software">HR Software</a>
                                    </li>
                                    <li>
                                        <a href="/payroll-software">Payroll Software</a>
                                    </li>
                                    <li>
                                        <a href="/leave-management">Leave Management</a>
                                    </li>
                                    <li>
                                        <a href="/time-attendance">Time & Attendance</a>
                                    </li>
                                    <li>
                                        <a href="/performance">Performance</a>
                                    </li>
                                    <li>
                                        <a href="/goals-qkrs">Goals & OKRs</a>
                                    </li>
                                </ul>

                            </div>
                            <div className="col-md-6 col-lg-4 mb-4 mb-lg-0 quick-contact">
                                <h3 className="mb-3">Contact</h3>
                                <p className="d-flex mb-3">
                                    <i className="bi bi-geo-alt-fill me-3" />
                                    <span>
                                       Corporate Office: #18/9, AR Plaza, 3rd Floor, 100 Feet Ring Road, BTM 1st Stage, Bengaluru-560029
                                    </span>
                                </p>
                                <a className="d-flex mb-3" href="#">
                                    <i className="bi bi-envelope-fill me-3" />
                                    <span>  sales@azsmenterprises.com</span>
                                </a>
                                <a className="d-flex mb-3" href="#">
                                    <i className="bi bi-telephone-fill me-3" />
                                    <span>09108799731</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row credits pt-3">
                    <div className="col-xl-12  text-center mb-3 mb-xl-0">
                        © HRMS 2025. All rights reserved.
                    </div>
                </div>
            </div>
            <a
                href="https://wa.me/+919108799731" // your WhatsApp number
                className="whatsapp-float text-white"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="bi bi-whatsapp whatsapp-icon"></i>
            </a>
        </footer>

    );
};

export default Footer;
