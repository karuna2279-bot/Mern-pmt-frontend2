import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Task from "./pages/Task";
import ProtectedRoute from "./components/ProtectedRoute";

import Navbar from "./components/Navbar";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  return (
    <Router>
      <Navbar setAuth={setIsAuthenticated} />
      {/* Home only visible when logged OUT */}
      <Routes>
        <Route path="/" element={ !isAuthenticated ? <Home /> : <Dashboard />
          }
        />
        <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/task"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Task />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
