import React from 'react';
import HeroSection from '../components/HeroSection';
import BrandSlider from '../components/BrandSlider';
import AboutSection from '../components/AboutSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Arcline from "../assets/images/arch-line.svg"
import CtaForm from '../components/CtaForm';
const Home = () => {
    return (
        <>
            <>
                {/* ======= Hero =======*/}
                <HeroSection />
                {/* End Hero*/}

                {/* brand slider */}
                <BrandSlider />
                {/* ======= About =======*/}
                <AboutSection />
                {/* End About*/}


                {/* ======= Services =======*/}
                <section className="section services__v3" id="services">
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-md-8 mx-auto text-center">
                                <span
                                    className="subtitle text-uppercase mb-3"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    Our Products
                                </span>
                                <h2 className="mb-3" data-aos="fade-up" data-aos-delay={100}>
                                    Empowering HR Innovation Through Cutting-Edge Solutions
                                </h2>
                            </div>
                        </div>
                        <div className="row g-4">
                            {/* HR Software */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={0}>
                                <div className="service-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between gap-5">
                                    <div>
                                        <span className="icon mb-4">
                                            <i className="bi bi-people" style={{ fontSize: "22px", color: "currentColor" }}></i>
                                        </span>
                                        <h3 className="fs-5 mb-3">HR Software</h3>
                                        <p className="mb-4">
                                            Streamline your HR operations with comprehensive software for employee management, onboarding, and more.
                                        </p>
                                    </div>
                                    <a className="special-link d-inline-flex gap-2 align-items-center text-decoration-none" href="/hr-software">
                                        <span className="icons">
                                            <i className="icon-1 bi bi-arrow-right-short" />
                                            <i className="icon-2 bi bi-arrow-right-short"> </i>
                                        </span>
                                        <span>Read more</span>
                                    </a>
                                </div>
                            </div>

                            {/* Payroll Software */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={200}>
                                <div className="service-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between gap-5">
                                    <div>
                                        <span className="icon mb-4">
                                            <i className="bi bi-cash-stack" style={{ fontSize: "22px", color: "currentColor" }}></i>
                                        </span>
                                        <h3 className="fs-5 mb-3">Payroll Software</h3>
                                        <p className="mb-4">
                                            Automate salary calculations, tax deductions, and payslip generation with accurate and reliable payroll software.
                                        </p>
                                    </div>
                                    <a className="special-link d-inline-flex gap-2 align-items-center text-decoration-none" href="/payroll-software">
                                        <span className="icons">
                                            <i className="icon-1 bi bi-arrow-right-short" />
                                            <i className="icon-2 bi bi-arrow-right-short"> </i>
                                        </span>
                                        <span>Read more</span>
                                    </a>
                                </div>
                            </div>

                            {/* Leave Management */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={300}>
                                <div className="service-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between gap-5">
                                    <div>
                                        <span className="icon mb-4">
                                            <i className="bi bi-calendar-check" style={{ fontSize: "22px", color: "currentColor" }}></i>
                                        </span>
                                        <h3 className="fs-5 mb-3">Leave Management</h3>
                                        <p className="mb-4">
                                            Manage employee leaves efficiently with an easy-to-use leave tracking and approval system.
                                        </p>
                                    </div>
                                    <a className="special-link d-inline-flex gap-2 align-items-center text-decoration-none" href="/leave-management">
                                        <span className="icons">
                                            <i className="icon-1 bi bi-arrow-right-short" />
                                            <i className="icon-2 bi bi-arrow-right-short"> </i>
                                        </span>
                                        <span>Read more</span>
                                    </a>
                                </div>
                            </div>

                            {/* Time & Attendance */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={400}>
                                <div className="service-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between gap-5">
                                    <div>
                                        <span className="icon mb-4">
                                            <i className="bi bi-clock" style={{ fontSize: "22px", color: "currentColor" }}></i>
                                        </span>
                                        <h3 className="fs-5 mb-3">Time & Attendance</h3>
                                        <p className="mb-4">
                                            Track employee attendance and working hours seamlessly with automated time management solutions.
                                        </p>
                                    </div>
                                    <a className="special-link d-inline-flex gap-2 align-items-center text-decoration-none" href="/time-attendance">
                                        <span className="icons">
                                            <i className="icon-1 bi bi-arrow-right-short" />
                                            <i className="icon-2 bi bi-arrow-right-short"> </i>
                                        </span>
                                        <span>Read more</span>
                                    </a>
                                </div>
                            </div>

                            {/* Performance */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={500}>
                                <div className="service-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between gap-5">
                                    <div>
                                        <span className="icon mb-4">
                                            <i className="bi bi-bar-chart-line" style={{ fontSize: "22px", color: "currentColor" }}></i>
                                        </span>
                                        <h3 className="fs-5 mb-3">Performance</h3>
                                        <p className="mb-4">
                                            Monitor and evaluate employee performance with insightful analytics and appraisal tools.
                                        </p>
                                    </div>
                                    <a className="special-link d-inline-flex gap-2 align-items-center text-decoration-none" href="/performance">
                                        <span className="icons">
                                            <i className="icon-1 bi bi-arrow-right-short" />
                                            <i className="icon-2 bi bi-arrow-right-short"> </i>
                                        </span>
                                        <span>Read more</span>
                                    </a>
                                </div>
                            </div>

                            {/* Goals & OKRs */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={600}>
                                <div className="service-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between gap-5">
                                    <div>
                                        <span className="icon mb-4">
                                            <i className="bi bi-flag" style={{ fontSize: "22px", color: "currentColor" }}></i>
                                        </span>
                                        <h3 className="fs-5 mb-3">Goals & OKRs</h3>
                                        <p className="mb-4">
                                            Set, track, and achieve organizational goals effectively with a structured OKR management system.
                                        </p>
                                    </div>
                                    <a className="special-link d-inline-flex gap-2 align-items-center text-decoration-none" href="/goals-qkrs">
                                        <span className="icons">
                                            <i className="icon-1 bi bi-arrow-right-short" />
                                            <i className="icon-2 bi bi-arrow-right-short"> </i>
                                        </span>
                                        <span>Read more</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ======= Features =======*/}
                <WhyChooseUs />
                {/* End Features*/}




                {/* End Pricing*/}
                {/* ======= How it works =======*/}
                <section className="section howitworks__v1" id="how-it-works">
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-md-6 text-center mx-auto">
                                <span
                                    className="subtitle text-uppercase mb-3"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    How it works
                                </span>
                                <h2 data-aos="fade-up" data-aos-delay={100}>
                                    How It Works
                                </h2>
                                <p data-aos="fade-up" data-aos-delay={200}>
                                    Our platform is designed to make managing your finances simple and
                                    efficient. Follow these easy steps to get started:{" "}
                                </p>
                            </div>
                        </div>
                        <div className="row g-md-5">
                            <div className="col-md-6 col-lg-3">
                                <div
                                    className="step-card text-center h-100 d-flex flex-column justify-content-start position-relative"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    <div data-aos="fade-right" data-aos-delay={500}>
                                        <img
                                            className="arch-line"
                                            src={Arcline}
                                            alt="hrm-img"
                                        />
                                    </div>
                                    <span className="step-number rounded-circle text-center fw-bold mb-5 mx-auto">
                                        1
                                    </span>
                                    <div>
                                        <h3 className="fs-5 mb-4">Sign Up</h3>
                                        <p>
                                            Visit our website or download our app to sign up. Provide basic
                                            information to set up your secure account.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="col-md-6 col-lg-3"
                                data-aos="fade-up"
                                data-aos-delay={600}
                            >
                                <div className="step-card reverse text-center h-100 d-flex flex-column justify-content-start position-relative">
                                    <div data-aos="fade-right" data-aos-delay={1100}>
                                        <img
                                            className="arch-line reverse"
                                            src={Arcline}
                                            alt="hrm-img"
                                        />
                                    </div>
                                    <span className="step-number rounded-circle text-center fw-bold mb-5 mx-auto">
                                        2
                                    </span>
                                    <h3 className="fs-5 mb-4">Set Up Your Profile</h3>
                                    <p>
                                        Add your personal or business details to tailor the platform to
                                        your specific needs.
                                    </p>
                                </div>
                            </div>
                            <div
                                className="col-md-6 col-lg-3"
                                data-aos="fade-up"
                                data-aos-delay={1200}
                            >
                                <div className="step-card text-center h-100 d-flex flex-column justify-content-start position-relative">
                                    <div data-aos="fade-right" data-aos-delay={1700}>
                                        <img
                                            className="arch-line"
                                            src={Arcline}
                                            alt="hrm-img"
                                        />
                                    </div>
                                    <span className="step-number rounded-circle text-center fw-bold mb-5 mx-auto">
                                        3
                                    </span>
                                    <h3 className="fs-5 mb-4">Explore Features</h3>
                                    <p>
                                        Access your dashboard for a summary of your finances: balances,
                                        recent transactions, and insights.
                                    </p>
                                </div>
                            </div>
                            <div
                                className="col-md-6 col-lg-3"
                                data-aos="fade-up"
                                data-aos-delay={1800}
                            >
                                <div className="step-card last text-center h-100 d-flex flex-column justify-content-start position-relative">
                                    <span className="step-number rounded-circle text-center fw-bold mb-5 mx-auto">
                                        4
                                    </span>
                                    <div>
                                        <h3 className="fs-5 mb-4">Invest and Grow</h3>
                                        <p>
                                            Discover a variety of investment opportunities tailored to your
                                            financial goals.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End How it works*/}
                {/* ======= Stats =======*/}
                <section className="stats__v3 section">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div
                                    className="d-flex flex-wrap content rounded-4"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    <div className="rounded-borders">
                                        <div className="rounded-border-1" />
                                        <div className="rounded-border-2" />
                                        <div className="rounded-border-3" />
                                    </div>
                                    <div
                                        className="col-12 col-sm-6 col-md-4 mb-4 mb-md-0 text-center"
                                        data-aos="fade-up"
                                        data-aos-delay={100}
                                    >
                                        <div className="stat-item">
                                            <h3 className="fs-1 fw-bold">
                                                <span
                                                    className="purecounter"
                                                    data-purecounter-start={0}
                                                    data-purecounter-end={10}
                                                    data-purecounter-duration={2}
                                                >
                                                    10
                                                </span>
                                                <span>K+</span>
                                            </h3>
                                            <p className="mb-0">Customer Satisfaction</p>
                                        </div>
                                    </div>
                                    <div
                                        className="col-12 col-sm-6 col-md-4 mb-4 mb-md-0 text-center"
                                        data-aos="fade-up"
                                        data-aos-delay={200}
                                    >
                                        <div className="stat-item">
                                            <h3 className="fs-1 fw-bold">
                                                {" "}
                                                <span
                                                    className="purecounter"
                                                    data-purecounter-start={0}
                                                    data-purecounter-end={200}
                                                    data-purecounter-duration={2}
                                                >
                                                    80
                                                </span>
                                                <span>%+</span>
                                            </h3>
                                            <p className="mb-0">Revenue Increase</p>
                                        </div>
                                    </div>
                                    <div
                                        className="col-12 col-sm-6 col-md-4 mb-4 mb-md-0 text-center"
                                        data-aos="fade-up"
                                        data-aos-delay={300}
                                    >
                                        <div className="stat-item">
                                            <h3 className="fs-1 fw-bold">
                                                <span
                                                    className="purecounter"
                                                    data-purecounter-start={0}
                                                    data-purecounter-end={20}
                                                    data-purecounter-duration={2}
                                                >
                                                    100
                                                </span>
                                                <span>x</span>
                                            </h3>
                                            <p className="mb-0">Business Growth</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Stats*/}


                {/* Services*/}


                {/* Testimonials*/}
                {/* ======= FAQ =======*/}
                <section className="section testimonials__v2" id="testimonials">
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-lg-5 mx-auto text-center">
                                <span
                                    className="subtitle text-uppercase mb-3"
                                    data-aos="fade-up"
                                    data-aos-delay={0}
                                >
                                    Testimonials
                                </span>
                                <h2 className="mb-3" data-aos="fade-up" data-aos-delay={100}>
                                    What Our Users Are Saying
                                </h2>
                                <p data-aos="fade-up" data-aos-delay={200}>
                                    Real Stories of Success and Satisfaction from Indian Businesses
                                </p>
                            </div>
                        </div>
                        <div className="row g-4" data-masonry='{"percentPosition": true }'>

                            {/* HR Software */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={0}>
                                <div className="testimonial rounded-4 p-4">
                                    <blockquote className="mb-3">
                                        “HR Software has completely simplified managing employee records in our Mumbai office. Onboarding and attendance tracking are now effortless.”
                                    </blockquote>
                                    <div className="testimonial-author d-flex gap-3 align-items-center">
                                        <div className="author-img bg-primary text-white d-flex justify-content-center align-items-center rounded-circle" style={{ width: "50px", height: "50px" }}>
                                            <i className="bi bi-person fs-5"></i>
                                        </div>
                                        <div className="lh-base">
                                            <strong className="d-block">Rohit Verma</strong>
                                            <span>HR Manager, Mumbai</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payroll Software */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={100}>
                                <div className="testimonial rounded-4 p-4">
                                    <blockquote className="mb-3">
                                        “Payroll Software makes salary calculations simple and accurate. Generating payslips for our Bangalore office takes just a few clicks.”
                                    </blockquote>
                                    <div className="testimonial-author d-flex gap-3 align-items-center">
                                        <div className="author-img bg-primary text-white d-flex justify-content-center align-items-center rounded-circle" style={{ width: "50px", height: "50px" }}>
                                            <i className="bi bi-person fs-5"></i>
                                        </div>
                                        <div className="lh-base">
                                            <strong className="d-block">Priya Mehta</strong>
                                            <span>Finance Head, Bangalore</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Leave Management */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={200}>
                                <div className="testimonial rounded-4 p-4">
                                    <blockquote className="mb-3">
                                        “Leave approvals and tracking are now transparent and hassle-free. Our Delhi team loves it!”
                                    </blockquote>
                                    <div className="testimonial-author d-flex gap-3 align-items-center">
                                        <div className="author-img bg-primary text-white d-flex justify-content-center align-items-center rounded-circle" style={{ width: "50px", height: "50px" }}>
                                            <i className="bi bi-person fs-5"></i>
                                        </div>
                                        <div className="lh-base">
                                            <strong className="d-block">Anil Kumar</strong>
                                            <span>Team Lead, Delhi</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Time & Attendance */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={300}>
                                <div className="testimonial rounded-4 p-4">
                                    <blockquote className="mb-3">
                                        “Time & Attendance tracking is highly accurate. It saves us hours of manual work every month in our Pune branch.”
                                    </blockquote>
                                    <div className="testimonial-author d-flex gap-3 align-items-center">
                                        <div className="author-img bg-primary text-white d-flex justify-content-center align-items-center rounded-circle" style={{ width: "50px", height: "50px" }}>
                                            <i className="bi bi-person fs-5"></i>
                                        </div>
                                        <div className="lh-base">
                                            <strong className="d-block">Neha Singh</strong>
                                            <span>Operations Manager, Pune</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Performance */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={400}>
                                <div className="testimonial rounded-4 p-4">
                                    <blockquote className="mb-3">
                                        “Performance management tools have made giving feedback and tracking growth simple. Our Hyderabad office is seeing great results.”
                                    </blockquote>
                                    <div className="testimonial-author d-flex gap-3 align-items-center">
                                        <div className="author-img bg-primary text-white d-flex justify-content-center align-items-center rounded-circle" style={{ width: "50px", height: "50px" }}>
                                            <i className="bi bi-person fs-5"></i>
                                        </div>
                                        <div className="lh-base">
                                            <strong className="d-block">Suresh Reddy</strong>
                                            <span>HR Executive, Hyderabad</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Goals & OKRs */}
                            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={500}>
                                <div className="testimonial rounded-4 p-4">
                                    <blockquote className="mb-3">
                                        “Setting and tracking Goals & OKRs has aligned our teams and improved productivity. Everyone knows what to focus on in our Chennai office.”
                                    </blockquote>
                                    <div className="testimonial-author d-flex gap-3 align-items-center">
                                        <div className="author-img bg-primary text-white d-flex justify-content-center align-items-center rounded-circle" style={{ width: "50px", height: "50px" }}>
                                            <i className="bi bi-person fs-5"></i>
                                        </div>
                                        <div className="lh-base">
                                            <strong className="d-block">Karan Mehta</strong>
                                            <span>Team Manager, Chennai</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>


                {/* End FAQ*/}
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
            </>

        </>
    );
};

export default Home;
