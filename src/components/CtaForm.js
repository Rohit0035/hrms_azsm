
import React from "react";
const CtaForm = () => {
    return (
        <>
            <form>
                <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <input type="text" className="form-control" placeholder="Enter your name" />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Contact Number</label>
                    <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">🇮🇳 +91</span>
                        <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Your mobile number"
                        />
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Company Email</label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="example@company.com"
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Company Name</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter company name"
                    />
                </div>

                <div className="mb-4">
                    <label className="form-label fw-semibold">No. of Employees</label>
                    <select className="form-select">
                        <option>Select</option>
                        <option>1-10</option>
                        <option>11-50</option>
                        <option>51-100</option>
                        <option>100+</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-danger w-100 fw-semibold rounded-pill py-2">
                    Request Free Trial
                </button>
            </form>
        </>
    );
};

export default CtaForm;
