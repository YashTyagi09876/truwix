import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createRoot } from 'react-dom/client';
import Home from "./Pages/HomePage.jsx";
import Contact1 from "./Pages/Contact1.jsx";
import About from "./Pages/About.jsx";
import Notfound from "./Pages/Notfound.jsx";
import CoreTeam from "./Components/CoreTeam.jsx";
import Career from "./Pages/Career.jsx";
import CareerPage from "./Components/CareerPage.jsx";
import Termcondition from "./Components/Termcondition.jsx";
import NotFound from "./Pages/Notfound.jsx";
import Services from "./Pages/Services.jsx";
// import Footer from "./Components/Footer.jsx";
import ThankYouPage from "./Pages/ThankYouPage.jsx";
import Business from "./Pages/Business.jsx";
import Signin from "./Components/Businescomponent/Signin.jsx";
import Signup from "./Components/Businescomponent/Signup.jsx";
import Admin from "./Admin.jsx";
import AdminDashboard from "./Components/AdminComponents/AdminDashboard.jsx";
import AdminLogin from "./Components/AdminComponents/AdminLogin.jsx";
import BusinessAdvisorManagement from "./Components/AdminComponents/BusinessAdvisorComponents/BusinessAdvisorManagement.jsx";
import LeadCRM from "./Components/AdminComponents/LeadCRMComponents/LeadCRM.jsx";
import HowItWorks from "./Pages/HowItWorks.jsx";
import ProjectsManagement from "./Components/AdminComponents/ProjectsManagement.jsx/ProjectsManagement.jsx";
import Profile from "./Pages/Profile.jsx";
import Privacy from './Pages/Privacy.jsx'
import UIUX from "./Components/ServicesComponent/UI/UX.jsx";
import ForgotPassword from "./Components/Businescomponent/ForgotPassword.jsx";
import Leave from "./Components/AdminComponents/LeaveMangement/Leave.jsx";
import  Attendence from "./Components/AdminComponents/AttendenceComponent/Attendence.jsx"
const App = () => { 
  return (
    <Router>
      <Routes>
        {/* Route Definitions */}
        <Route path="/" element={<Home />} />
        <Route path="/contact1" element={<Contact1 />} />
        <Route path="/about" element={<About />} />
        <Route path="/Notfound" element={<Notfound />} />
        <Route path="/CoreTeam" element={<CoreTeam />} />
        <Route path="/Career" element={<Career />} />
        <Route path="/Careerpage" element={<CareerPage />} />
        <Route path="/Termcondition" element={<Termcondition />} />
        <Route path="/Privacy" element={<Privacy />} />
        <Route path="/business-advisor-signin" element={<Signin />} />
        <Route path="/business-advisor-signup" element={<Signup />} />
        <Route path="/business-advisor-forgot-password" element={<ForgotPassword />} />
        <Route path="/business-advisor" element={<Business />} />
        <Route path="/thankyou-page" element={<ThankYouPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/howitworks" element={<HowItWorks />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/ui-ux/:id" element={<UIUX />} />


        <Route path="/secure/admin-login" element={<AdminLogin />} />

        {/* Admin Routes */}
        <Route path='/admin-dashboard' element={<Admin />}>
          <Route path='/admin-dashboard' element={<AdminDashboard />} />
          <Route path='/admin-dashboard/business-advisor' element={<BusinessAdvisorManagement />} />
          <Route path='/admin-dashboard/projects' element={<ProjectsManagement/>} />
          <Route path='/admin-dashboard/lead-crm' element={<LeadCRM />} />
          <Route path='/admin-dashboard/Leave' element={<Leave/>} />
          <Route path='/admin-dashboard/Attendence' element={<Attendence/>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* <Footer /> */}
    </Router>
  );
};

export default App;
