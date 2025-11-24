import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { TypeAnimation } from 'react-type-animation';
import AboutSection from '../components/AboutSection';
import Arcline from "../assets/images/arch-line.svg"
import CtaForm from '../components/CtaForm';

const Contact = () => {


    return (
        <div className="py-5">

            {/* Hero Section */}
            <section
                className="text-center sec-about"
                data-aos="fade-up"
                style={{ backgroundColor: '#b21b10' }}
            >
                <div className="container">
                    <h1 className="display-4 fw-bold text-white">Contact Us</h1>
                    <p className="lead text-white">
                        Your trusted partner in smart, simplified, and scalable HRMS solutions.
                    </p>
                </div>
            </section>

             {/* ======= Contact =======*/}
                <section className="section contact__v2" id="contact">
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-md-6 col-lg-7 mx-auto text-center">
                                <span
                                    className="subtitle text-uppercase mb-3"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    Contact
                                </span>
                                <h2 className="h2 fw-bold mb-3" data-aos="fade-up" data-aos-delay={0}>
                                    Contact Us
                                </h2>
                                <p data-aos="fade-up" data-aos-delay={100}>
                                    Utilize our tools to develop your concepts and bring your vision to
                                    life. Once complete, effortlessly share your creations.
                                </p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="d-flex gap-5 flex-column">
                                    <a href='tel:+91+919108799731' className='w-100 text-decoration-none text-dark'>
                                        <div
                                            className="d-flex align-items-start gap-3"
                                            data-aos="fade-up"
                                            data-aos-delay={0}

                                        >
                                            <div className="icon d-block">
                                                <i className="bi bi-telephone" />
                                            </div>
                                            <span>
                                                {" "}
                                                <span className="d-block">Phone</span>
                                                <strong>+919108799731</strong>
                                            </span>
                                        </div>
                                    </a>
                                    <a href='mailto:sales@azsmenterprises.com' className='w-100 text-decoration-none text-dark'>

                                        <div
                                            className="d-flex align-items-start gap-3"
                                            data-aos="fade-up"
                                            data-aos-delay={100}
                                        >
                                            <div className="icon d-block">
                                                <i className="bi bi-send" />
                                            </div>
                                            <span>
                                                {" "}
                                                <span className="d-block">Email</span>
                                                <strong>sales@azsmenterprises.com</strong>
                                            </span>

                                        </div>
                                    </a>
                                    <div
                                        className="d-flex align-items-start gap-3"
                                        data-aos="fade-up"
                                        data-aos-delay={200}
                                    >
                                        <div className="icon d-block">
                                            <i className="bi bi-geo-alt" />
                                        </div>
                                        <span>
                                            {" "}
                                            <span className="d-block">Address</span>
                                            <address className="fw-bold">
                                                Corporate Office: #18/9, AR Plaza, 3rd Floor, <br />100 Feet Ring Road, BTM 1st Stage, Bengaluru-560029                                            </address>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6" id="demo">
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
                {/* End Contact*/}

        </div>
    );
};

export default Contact;
