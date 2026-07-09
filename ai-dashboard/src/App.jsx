import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";

import { ThemeContext } from "./context/ThemeContext";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Candidates from "./pages/Candidates";
import Insights from "./pages/Insights";
import Settings from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import UploadPage from "./pages/UploadPage";
import Reports from "./pages/Reports";
import CompareCandidates from "./pages/CompareCandidates";
import ResumeQuestions from "./pages/ResumeQuestions";
function App() {
  const { theme } =
    useContext(ThemeContext);

  return (
    <BrowserRouter>
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background:
            theme === "dark"
              ? "#0f172a"
              : "#f8fafc",

          color:
            theme === "dark"
              ? "white"
              : "#0f172a",

          transition:
            "all 0.3s ease",
        }}
      >
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div
          style={{
            flex: 1,
            marginLeft: "280px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Navbar */}
          <Navbar />

          {/* Pages */}
          <div
            style={{
              padding: "20px",
            }}
          >
            <Routes>

              <Route
                path="/"
                element={<Dashboard />}
              />

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/upload"
                element={<UploadPage />}
              />

              <Route
                path="/reports"
                element={<Reports />}
              />
              <Route
  path="/resume-ai"
  element={<ResumeQuestions />}
/>

              <Route
                path="/candidates"
                element={<Candidates />}
              />

              <Route
                path="/insights"
                element={<Insights />}
              />
              <Route
              path="/resume-ai"
              element={<ResumeQuestions />}
              />

              <Route
                path="/settings"
                element={<Settings />}
              />
              <Route
  path="/compare"
  element={<CompareCandidates />}
/>

            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;