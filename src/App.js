import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";

// Pages
import Home from "./pages/Home";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import HrSoftware from "./pages/HrSoftware";
import Performance from "./pages/Performance";
import PayrollSoftware from "./pages/PayrollSoftware";
import LeaveManagement from "./pages/LeaveManagement";
import TimeAttendance from "./pages/TimeAttendance";
import GoalsOKRs from "./pages/GoalsOKRs";
import Contact from "./pages/Contact";
import PayrollComparison from "./pages/PayrollComparison";


function App() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/hr-software" element={<HrSoftware />} />
        <Route path="/payroll-software" element={<PayrollSoftware />} />
        <Route path="/leave-management" element={<LeaveManagement />} />
        <Route path="/time-attendance" element={<TimeAttendance />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/goals-qkrs" element={<GoalsOKRs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/payroll-comparison" element={<PayrollComparison />} />


      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
