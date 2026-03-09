import React from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import DocumentViewer from "./pages/DocumentViewer";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import axios from "axios";

const App = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const sucess = await axios.get("http://localhost:3000/api/auth/logout", {
        withCredentials: true,
      });
      if (sucess) {
        logout();
        window.alert("Account Logout successfully");
        navigate("/");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message || "Account logout  failed";
      window.alert(message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-lg font-semibold">Digital Signature</span>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/" className="hover:text-sky-400">
              Home
            </Link>
            <Link to="/dashboard" className="hover:text-sky-400">
              Dashboard
            </Link>
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="hover:text-sky-400">
                  Login
                </Link>
                <Link to="/signup" className="hover:text-sky-400">
                  Signup
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="rounded bg-slate-800 px-3 py-1 text-xs hover:bg-slate-700"
              >
                Logout
              </button>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />
            }
          />
          <Route
            path="/signup"
            element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <SignupPage />
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Document route; id param so you can fetch by id */}
          <Route
            path="/document/:id"
            element={
              <ProtectedRoute>
                <DocumentViewer />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;
