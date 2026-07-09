import { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Settings() {
  const { theme, setTheme } =
    useContext(ThemeContext);

  const [companyName, setCompanyName] =
    useState("AI Interview Intelligence");

  const [autoReport, setAutoReport] =
    useState(true);

  const [candidateRanking, setCandidateRanking] =
    useState(true);

  const [voiceAnalysis, setVoiceAnalysis] =
    useState(true);

  const saveSettings = () => {
    localStorage.setItem(
      "companyName",
      companyName
    );

    alert(
      "Settings Saved Successfully"
    );
  };

  return (
    <div
      style={{
        color:
          theme === "dark"
            ? "white"
            : "#0f172a",

        padding: "20px",
      }}
    >
      <h1>⚙️ Settings</h1>

      {/* Platform Settings */}
      <div
        style={{
          background:
            theme === "dark"
              ? "#1e293b"
              : "#ffffff",

          padding: "25px",
          borderRadius: "20px",
          marginTop: "20px",

          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2>Platform Settings</h2>

        <div
          style={{
            marginTop: "20px",
          }}
        >
          <label>
            Company Name
          </label>

          <input
            type="text"
            value={companyName}
            onChange={(e) =>
              setCompanyName(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "10px",
              border: "none",
            }}
          />
        </div>

        <div
          style={{
            marginTop: "20px",
          }}
        >
          <label>Theme</label>

          <select
            value={theme}
            onChange={(e) =>
              setTheme(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "10px",
            }}
          >
            <option value="dark">
              Dark
            </option>

            <option value="light">
              Light
            </option>
          </select>
        </div>
      </div>

      {/* AI Features */}
      <div
        style={{
          background:
            theme === "dark"
              ? "#1e293b"
              : "#ffffff",

          padding: "25px",
          borderRadius: "20px",
          marginTop: "20px",

          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2>AI Features</h2>

        <div
          style={{
            marginTop: "15px",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={autoReport}
              onChange={() =>
                setAutoReport(
                  !autoReport
                )
              }
            />
            {" "}
            Auto Generate PDF Report
          </label>
        </div>

        <div
          style={{
            marginTop: "15px",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={
                candidateRanking
              }
              onChange={() =>
                setCandidateRanking(
                  !candidateRanking
                )
              }
            />
            {" "}
            Enable Candidate Ranking
          </label>
        </div>

        <div
          style={{
            marginTop: "15px",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={
                voiceAnalysis
              }
              onChange={() =>
                setVoiceAnalysis(
                  !voiceAnalysis
                )
              }
            />
            {" "}
            Enable Voice Stress Analysis
          </label>
        </div>
      </div>

      {/* System Information */}
      <div
        style={{
          background:
            theme === "dark"
              ? "#1e293b"
              : "#ffffff",

          padding: "25px",
          borderRadius: "20px",
          marginTop: "20px",

          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2>
          System Information
        </h2>

        <p>Version: 2.0</p>

        <p>
          AI Interview Intelligence
          Platform
        </p>

        <p>Powered by:</p>

        <ul>
          <li>React</li>
          <li>Flask</li>
          <li>TensorFlow</li>
          <li>Scikit-Learn</li>
          <li>OpenCV</li>
        </ul>
      </div>

      <button
        onClick={saveSettings}
        style={{
          marginTop: "25px",
          padding: "12px 25px",
          background: "#22c55e",
          border: "none",
          borderRadius: "12px",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Save Settings
      </button>
    </div>
  );
}

export default Settings;