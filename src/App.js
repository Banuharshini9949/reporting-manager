import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ManagerDashboard from "./components/ManagerDashboard";
import ManagerProfile from "./components/ManagerProfile";
import Settings from "./components/Settings";
import Help from "./components/Help";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<ManagerDashboard />} />
            <Route path="/profile" element={<ManagerProfile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
