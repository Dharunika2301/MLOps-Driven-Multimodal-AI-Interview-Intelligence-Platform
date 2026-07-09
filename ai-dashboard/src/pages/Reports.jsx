import { useEffect, useState, useContext } from "react";
import axios from "axios";

import { ThemeContext } from "../context/ThemeContext";
import PerformanceChart from "../components/PerformanceChart";

function Reports() {
  const [history, setHistory] = useState([]);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/history")
      .then((response) => {
        setHistory(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const textColor =
    theme === "dark"
      ? "white"
      : "#0f172a";

  const cardBg =
    theme === "dark"
      ? "#1e293b"
      : "#ffffff";

  return (
    <div
      style={{
        padding: "30px",
        color: textColor,
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
          fontSize: "2rem",
        }}
      >
        📋 Interview Reports
      </h1>

      {history.length === 0 ? (
        <h2>
          No Interview Records Found
        </h2>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            style={{
              background: cardBg,
              padding: "25px",
              borderRadius: "20px",
              marginBottom: "25px",

              boxShadow:
                "0 8px 20px rgba(0,0,0,0.15)",

              border:
                theme === "light"
                  ? "1px solid #e2e8f0"
                  : "none",
            }}
          >
            {/* Header */}

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <h2>
                Interview #
                {index + 1}
              </h2>

              <div
                style={{
                  background:
                    item.final_score >= 80
                      ? "#16a34a"
                      : item.final_score >=
                        60
                      ? "#f59e0b"
                      : "#dc2626",

                  color: "white",

                  padding:
                    "8px 15px",

                  borderRadius:
                    "20px",

                  fontWeight:
                    "bold",
                }}
              >
                {item.final_score >= 80
                  ? "Excellent"
                  : item.final_score >=
                    60
                  ? "Good"
                  : "Needs Improvement"}
              </div>
            </div>

            <hr
              style={{
                margin:
                  "15px 0",
                borderColor:
                  "#334155",
              }}
            />

            {/* Metrics */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(250px,1fr))",
                gap: "15px",
              }}
            >
              <Metric
                label="👤 Candidate"
                value={
                  item.candidate_name
                }
              />

              <Metric
                label="🏆 Final Score"
                value={`${item.final_score}%`}
              />

              <Metric
                label="😊 Emotion"
                value={item.emotion}
              />

              <Metric
                label="👀 Eye Contact"
                value={`${item.eye_contact}%`}
              />

              <Metric
                label="👁️ Blink Count"
                value={
                  item.blink_count
                }
              />

              <Metric
                label="🎤 Communication"
                value={`${item.communication_score}%`}
              />

              <Metric
                label="🎯 Head Pose"
                value={
                  item.head_pose
                }
              />

              <Metric
                label="⚠️ Lie Risk"
                value={`${item.deception_risk}%`}
              />

              <Metric
                label="🎙 Voice Stress"
                value={
                  item.voice_stress
                }
              />

              <Metric
                label="🧠 Emotion Shift"
                value={
                  item.emotion_shift
                    ? "YES"
                    : "NO"
                }
              />
            </div>

            {/* Date */}

            {item.timestamp && (
              <div
                style={{
                  marginTop: "20px",
                  color:
                    theme === "dark"
                      ? "#94a3b8"
                      : "#64748b",
                }}
              >
                ⏰ Analysis Date:
                {" "}
                {item.timestamp}
              </div>
            )}

            {/* Feedback */}

            <div
              style={{
                marginTop: "20px",

                background:
                  theme === "dark"
                    ? "#0f172a"
                    : "#f8fafc",

                padding: "15px",

                borderRadius:
                  "15px",
              }}
            >
              <h3>
                🤖 AI Feedback
              </h3>

              <ul>
                {item.feedback?.map(
                  (
                    feedback,
                    idx
                  ) => (
                    <li
                      key={idx}
                    >
                      {
                        feedback
                      }
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Suspicious Indicators */}

            <div
              style={{
                marginTop: "15px",

                background:
                  theme === "dark"
                    ? "#111827"
                    : "#fef2f2",

                padding: "15px",

                borderRadius:
                  "15px",
              }}
            >
              <h3>
                🚨 Suspicious Indicators
              </h3>

              {item.suspicious_indicators &&
              item
                .suspicious_indicators
                .length > 0 ? (
                item.suspicious_indicators.map(
                  (
                    indicator,
                    idx
                  ) => (
                    <p
                      key={idx}
                    >
                      ⚠️{" "}
                      {
                        indicator
                      }
                    </p>
                  )
                )
              ) : (
                <p>
                  ✅ No
                  suspicious
                  indicators
                  detected
                </p>
              )}
            </div>
          </div>
        ))
      )}

      <div
        style={{
          marginTop: "40px",
        }}
      >
        <PerformanceChart
          history={history}
        />
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
}) {
  return (
    <div
      style={{
        background:
          "rgba(59,130,246,0.08)",

        padding: "12px",

        borderRadius: "12px",
      }}
    >
      <strong>{label}</strong>

      <div
        style={{
          marginTop: "5px",
        }}
      >
        {value}
      </div>
    </div>
  );
}

export default Reports;