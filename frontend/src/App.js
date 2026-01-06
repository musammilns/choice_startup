import React, { createContext, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Signup from "./components/SignupPage";
import OtpVerificationPage from "./pages/OtpVerificationPage";
import Login from "./components/LoginPage";
import Contact from "./components/Contact";
import ForgotPasswordPage from "./components/ForgotPasswordPage";
import Dashboard from "./components/Dashboard";
import PremiumModel from "./components/PremiumModel";
import Features from "./pages/Features";
import UGCourse from "./pages/UGCourse";
import CollegeGuidance from "./pages/CollegeGuidance";
import RoadmapDesigner from "./pages/RoadmapDesigner";
import JobMarketForecasting from "./pages/JobMarketForecasting";
import StartupPathway from "./pages/StartupPathway";
import CareerPathVisualizer from "./pages/CareerPathVisualizer";
import ProfileSetup from "./pages/profile-setup";
import Assessment from "./components/Assessment"; 
import { TermsOfService, PrivacyPolicy } from "./components/Terms";
import { data, careerGoals } from "./data";

export const DataContext = createContext();

const App = () => {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    emailNotifications: false,
    language: "en",
    autoSave: true,
    soundEffects: true,
  });

  // Student profile state
  const [studentProfile, setStudentProfile] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("appSettings");
      if (saved) {
        setSettings(JSON.parse(saved));
      }
      
      // Load student profile
      const profile = localStorage.getItem("studentProfile");
      if (profile) {
        setStudentProfile(JSON.parse(profile));
      }
    } catch (err) {
      console.error("Failed to load settings:", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("appSettings", JSON.stringify(settings));
      
      // Save student profile
      if (studentProfile) {
        localStorage.setItem("studentProfile", JSON.stringify(studentProfile));
      }
    } catch (err) {
      console.error("Failed to save settings:", err);
    }
  }, [settings, studentProfile]);

  return (
    <DataContext.Provider value={{ 
      data, 
      careerGoals, 
      settings, 
      setSettings,
      studentProfile,
      setStudentProfile 
    }}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp-verify" element={<OtpVerificationPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/features" element={<Features />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/ug-course" element={<UGCourse />} />
          <Route path="/college-guidance" element={<CollegeGuidance />} />
          <Route path="/roadmap-designer" element={<RoadmapDesigner />} />
          <Route path="/job-market" element={<JobMarketForecasting />} />
          <Route path="/startup-pathway" element={<StartupPathway />} />
          <Route path="/career-path" element={<CareerPathVisualizer />} />
          <Route path="/pricing" element={<PremiumModel />} />
          <Route path="/settings" element={<Contact />} /> 
        </Routes>
      </Router>
    </DataContext.Provider>
  );
};

export default App;