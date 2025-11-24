
import { Link } from "react-router-dom";
import React from 'react';
import Logo from "../assets/images/logo/logo.png"


const Header = () => {
    return (
        <>
            <header
                className="fbs__net-navbar navbar navbar-expand-lg dark"
                aria-label="freebootstrap.net navbar"
            >
                <div className="container d-flex align-items-center justify-content-between">
                    <a className="navbar-brand w-auto" href="/">
                        <img
                            className="logo dark img-fluid logo-st"
                            src={Logo}
                            alt=""
                    
                        />
                        <img
                            className="logo light img-fluid logo-st"
                            src={Logo}
                            alt="r"
                        />
                    </a>
                    <div className="d-flex ms-auto d-block d-sm-none">
                        <a
                            className="btn btn-primary str-link btn-sm py-2 me-2 text-white"
                            href="https://hrmssoftwares.in/admin/"
                        >
                            Login
                        </a>
                        <a
                            className="btn btn-primary str-link  btn-sm p-2 text-white"
                            href="#demo"
                        >
                            Book a Demo
                        </a>
                    </div>
                    {/* Start offcanvas*/}
                    <div
                        className="offcanvas offcanvas-start w-75"
                        id="fbs__net-navbars"
                        tabIndex={-1}
                        aria-labelledby="fbs__net-navbarsLabel"
                    >
                        <div className="offcanvas-header">
                            <div className="offcanvas-header-logo">
                                <a
                                    className="logo-link"
                                    id="fbs__net-navbarsLabel"
                                    href="index-2.html"
                                >
                                    {/* logo dark*/}
                                    <img
                                        className="logo dark img-fluid logo-st"
                                        src={Logo}
                                        alt="hrm-img"
                                    />
                                    {/* logo light*/}
                                    <img
                                        className="logo light img-fluid logo-st"
                                        src={Logo}
                                        alt="hrm-img"
                                    />
                                </a>
                            </div>
                            <button
                                className="btn-close btn-close-black"
                                type="button"
                                data-bs-dismiss="offcanvas"
                                aria-label="Close"
                            />
                        </div>
                        <div className="offcanvas-body align-items-lg-center">
                            <ul className="navbar-nav nav me-auto ps-lg-5 mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <a
                                        className="nav-link scroll-link active"
                                        aria-current="page"
                                        href="/"
                                    >
                                        Home
                                    </a>
                                </li>
                                 <li className="nav-item">
                                    <a
                                        className="nav-link scroll-link"
                                        aria-current="page"
                                        href="/about"
                                    >
                                        About Us
                                    </a>
                                </li>
                                <li className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        Products <i className="bi bi-chevron-down" />
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="/hr-software">
                                                HR Software
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="nav-link scroll-link dropdown-item"
                                                href="/payroll-software"
                                            >
                                                Payroll Software
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="nav-link scroll-link dropdown-item"
                                                href="/leave-management"
                                            >
                                                Leave Management
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="nav-link scroll-link dropdown-item"
                                                href="/time-attendance"
                                            >
                                                Time &amp; Attendance
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="nav-link scroll-link dropdown-item"
                                                href="/performance"
                                            >
                                                Performance
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="nav-link scroll-link dropdown-item"
                                                href="/goals-qkrs"
                                            >
                                                Goals &amp; OKRs
                                            </a>
                                        </li>
                                    </ul>
                                </li>
                                <li className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        Compare <i className="bi bi-chevron-down" />
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="/payroll-comparison">
                                                Craze Vs Zoho Payroll
                                            </a>
                                        </li>
                                    </ul>
                                </li>
                                {/* <li className="nav-item">
                                    <a className="nav-link scroll-link" href="#pricing">
                                        Pricing
                                    </a>
                                </li> */}
                                {/* <li className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        Resources <i className="bi bi-chevron-down" />
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Blog
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Brand reviews
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Brand alternatives
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Best software
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Guides
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Knowledge
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                Investor Database
                                            </a>
                                        </li>
                                        <li>
                                            <a className="nav-link scroll-link dropdown-item" href="#">
                                                {" "}
                                                YC application review
                                            </a>
                                        </li>
                                    </ul>
                                </li> */}
                                <li className="nav-item">
                                    <a className="nav-link scroll-link" href="/contact">
                                        Contact Us
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    {/* End offcanvas*/}
                    <div className="ms-auto w-auto">
                        <div className="header-social d-flex align-items-center gap-1">
                            <a className="btn btn-primary py-2 me-2" href="https://hrmssoftwares.in/admin/">
                                Login
                            </a>
                            <a className="btn btn-primary py-2" href="#demo">
                                Book a Demo
                            </a>
                            <button
                                className="fbs__net-navbar-toggler justify-content-center align-items-center ms-auto"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#fbs__net-navbars"
                                aria-controls="fbs__net-navbars"
                                aria-label="Toggle navigation"
                                aria-expanded="false"
                            >
                                <svg
                                    className="fbs__net-icon-menu"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1={21} x2={3} y1={6} y2={6} />
                                    <line x1={15} x2={3} y1={12} y2={12} />
                                    <line x1={17} x2={3} y1={18} y2={18} />
                                </svg>
                                <svg
                                    className="fbs__net-icon-close"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;
