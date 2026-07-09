import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

import ScoreChart from "../components/ScoreChart";
import MetricCard from "../components/MetricCard";
import ScoreGauge from "../components/ScoreGauge";
import DashboardStats from "../components/DashboardStats";
import EmotionTimeline from "../components/EmotionTimeline";
import TruthfulnessTimeline from "../components/TruthfulnessTimeline";

function Dashboard() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const location = useLocation();

  useEffect(() => {

  axios
    .get("http://127.0.0.1:5000/history")
    .then((response) => {
      setHistory(response.data);
    });

  axios
    .get("http://127.0.0.1:5000/results")
    .then((response) => {
      setData(response.data);
    })
    .catch((error) => {
      console.error(error);
    });

}, [location]);

  if (!data) {
    return (
      <h2
        style={{
          color: "white",
          padding: "20px 40px",
        }}
      >
        Loading Results...
      </h2>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        color: "white",
      }}
    >
 <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 25px",
    borderRadius: "20px",
    background:
      "linear-gradient(135deg,#0f172a,#1e293b)",
    marginBottom: "15px",
  }}
>
  
  <div>
    <h1 style={{ margin: 0 }}>
      {data.candidate_name}
    </h1>

    <p style={{ color: "#94a3b8" }}>
      Interview Analysis Report
    </p>
  </div>

  <div
    style={{
      textAlign: "right",
    }}
  >
    <h1
      style={{
        color: "#22c55e",
        margin: 0,
      }}
    >
      {data.final_score}%
    </h1>

    <p>Overall Score</p>
  </div>
</div>
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  }}
>

</div>
      {/* Metrics */}
     {/* KPI Gauges */}

<h2 style={{ marginTop: "30px" }}>
  Performance Overview
</h2>

<div
  style={{
    display: "grid",
gridTemplateColumns:
  "repeat(4,1fr)",
gap: "20px",
    marginTop: "20px",
  }}
>
  <ScoreGauge
    title="Final Score"
    value={data.final_score}
  />

  <ScoreGauge
    title="Communication"
    value={data.communication_score}
  />

  <ScoreGauge
    title="Lie Risk"
    value={100 - data.deception_risk}
  />
  <ScoreGauge
  title="Confidence"
  value={
    Math.round(
      (
        data.eye_contact +
        data.communication_score +
        (100 - data.deception_risk)
      ) / 3
    )
  }
/>
</div>
<h2
  style={{
    marginTop: "20px",
    marginBottom: "15px",
    fontSize: "28px",
  }}
>
  Behavioral Analysis
</h2>
<div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(450px,1fr))",
    gap: "20px",
    marginTop: "30px",
  }}
>
  {data.emotion_timeline &&
   data.emotion_timeline.length > 0 && (
    <EmotionTimeline
      timeline={data.emotion_timeline}
    />
  )}

  {data.truthfulness_timeline &&
   data.truthfulness_timeline.length > 0 && (
    <TruthfulnessTimeline
      timeline={data.truthfulness_timeline}
    />
  )}
</div>
{/* Risk Analysis */}

<h2 style={{ marginTop: "40px" }}>
  Risk Analysis
</h2>

<div
  style={{
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "20px",
  }}
>
  <MetricCard
    title="Eye Contact"
    value={`${data.eye_contact}%`}
    color="#3b82f6"
  />

  <MetricCard
    title="Blink Count"
    value={data.blink_count}
    color="#10b981"
  />

  <MetricCard
    title="Emotion"
    value={data.emotion}
    color="#f59e0b"
  />

  <MetricCard
    title="Stress Level"
    value={data.stress_level}
    color="#ef4444"
  />

  <MetricCard
    title="Voice Stress"
    value={data.voice_stress}
    color="#8b5cf6"
  />

  <MetricCard
    title="Question Risk"
    value={data.question_analysis?.risk}
    color="#06b6d4"
  />
</div>
<div
  style={{
    background:
      data.hiring_recommendation ===
      "STRONG HIRE"
        ? "#14532d"
        : data.hiring_recommendation ===
          "HIRE WITH CAUTION"
        ? "#92400e"
        : "#7f1d1d",

    padding: "25px",
    borderRadius: "20px",
    marginTop: "30px",
    textAlign: "center",
  }}
>
  <h1>
    {data.hiring_recommendation ===
    "STRONG HIRE"
      ? "✅ STRONG HIRE"
      : data.hiring_recommendation ===
        "HIRE WITH CAUTION"
      ? "🟡 HIRE WITH CAUTION"
      : "❌ REJECT"}
  </h1>
</div>   
{/* AI Risk Indicators */}

<h2 style={{ marginTop: "40px" }}>
  AI Risk Indicators
</h2>

<div
  style={{
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "20px",
  }}
>
  <MetricCard
    title="Deception Risk"
    value={`${data.deception_risk}%`}
    color="#dc2626"
  />

  <MetricCard
    title="Emotion Shift"
    value={
      data.emotion_shift
        ? "YES"
        : "NO"
    }
    color="#f97316"
  />

  <MetricCard
    title="Head Pose"
    value={data.head_pose}
    color="#22c55e"
  />
</div>

      {/* Download Button */}
      <button
        onClick={() =>
          window.open(
            "http://127.0.0.1:5000/download-report",
            "_blank"
          )
        }
        style={{
          padding: "12px 20px",
          background: "#22c55e",
          border: "none",
          borderRadius: "10px",
          color: "white",
          marginTop: "25px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Download PDF Report
      </button>

      {/* AI Feedback */}
      <div style={{ marginTop: "30px" }}>
        <h2
  style={{
    marginTop: "30px",
    marginBottom: "20px",
  }}
>
  Gemini AI Evaluation
</h2>

<div
  style={{
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "20px",
  }}
>
  <MetricCard
    title="Confidence"
    value={`${data.ai_feedback?.confidence_score}%`}
    color="#22c55e"
  />

  <MetricCard
    title="Technical"
    value={`${data.ai_feedback?.technical_depth}%`}
    color="#3b82f6"
  />

  <MetricCard
    title="Grammar"
    value={`${data.ai_feedback?.grammar_score}%`}
    color="#f59e0b"
  />

  <MetricCard
    title="AI Communication"
    value={`${data.ai_feedback?.communication_score}%`}
    color="#8b5cf6"
  />
</div>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  }}
>

  <div
    style={{
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255,255,255,0.08)",
  padding: "20px",
  borderRadius: "15px",

  maxHeight: "500px",
  overflowY: "auto",
}}
  >
    <h2
      style={{
        color: "#22c55e",
        marginBottom: "15px",
      }}
    >
      Strengths Analysis
    </h2>

    {data.ai_feedback?.strengths?.length > 0 ? (
      data.ai_feedback.strengths.map(
        (item, index) => (
          <p
            key={index}
            style={{
              marginBottom: "10px",
              lineHeight: "1.6",
            }}
          >
            • {item}
          </p>
        )
      )
    ) : (
      <p>No strengths identified</p>
    )}
  </div>

  <div
     style={{
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255,255,255,0.08)",
  padding: "20px",
  borderRadius: "15px",

  height: "420px",
  overflowY: "auto",
}}
  >
    <h2
      style={{
        color: "#f59e0b",
        marginBottom: "15px",
      }}
    >
      AI Areas For Improvement
    </h2>

    {data.ai_feedback?.weaknesses?.length > 0 ? (
      data.ai_feedback.weaknesses.map(
        (item, index) => (
          <p
            key={index}
            style={{
              marginBottom: "10px",
              lineHeight: "1.6",
            }}
          >
           • {item}
          </p>
        )
      )
    ) : (
      <p>No improvement areas identified</p>
    )}
  </div>
  <div
  style={{
    background:
  "rgba(255,255,255,0.05)",

backdropFilter:
  "blur(15px)",

border:
  "1px solid rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "15px",
    marginTop: "20px",
  }}
>
  <h2>Assessment Recommendation</h2>

  <p
    style={{
      lineHeight: "1.8",
      color: "#e2e8f0",
    }}
  >
    {data.ai_feedback?.recommendation}
  </p>
</div>

</div>

<div
  style={{
    background:
      "linear-gradient(135deg,#0f172a,#1e293b)",
    padding: "15px 25px",
    borderRadius: "20px",
    marginTop: "20px",
    boxShadow:
      "0 8px 20px rgba(0,0,0,0.3)",
  }}
>
  <h2
  style={{
    marginBottom: "15px",
    fontWeight: "600",
  }}
>
  Interview Summary
</h2>

  <p
    style={{
      color: "#e2e8f0",
      lineHeight: "1.8",
      fontSize: "15px",
    }}
  >
    {data.interview_summary ||
      "Summary not available"}
  </p>
</div>

<div
  style={{
    background:
  "rgba(255,255,255,0.05)",

backdropFilter:
  "blur(15px)",

border:
  "1px solid rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "15px",
    marginTop: "20px",
  }}
>
  <details>
  <summary
    style={{
      cursor: "pointer",
      fontSize: "18px",
      fontWeight: "600",
    }}
  >
    Interview Transcript
  </summary>

  <p
    style={{
      marginTop: "20px",
      lineHeight: "1.8",
    }}
  >
    {data.transcript}
  </p>
</details>
</div>
       <div
  style={{
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: "25px",
    marginTop: "20px",
    borderRadius: "20px",
  }}
>
  <h2
    style={{
      marginBottom: "20px",
      color: "#f59e0b",
    }}
  >
    Risk Indicators
  </h2>

  {data.suspicious_indicators &&
  data.suspicious_indicators.length > 0 ? (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
      }}
    >
      {data.suspicious_indicators.map(
        (item, index) => (
          <div
            key={index}
            style={{
              background:
                "rgba(239,68,68,0.15)",
              border:
                "1px solid rgba(239,68,68,0.3)",
              color: "#fca5a5",
              padding: "10px 18px",
              borderRadius: "30px",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            {item}
          </div>
        )
      )}
    </div>
  ) : (
    <div
      style={{
        background:
          "rgba(34,197,94,0.15)",
        border:
          "1px solid rgba(34,197,94,0.3)",
        color: "#86efac",
        padding: "12px 18px",
        borderRadius: "30px",
        display: "inline-block",
        fontWeight: "600",
      }}
    >
       No risk indicators detected
    </div>
  )}
</div>
</div>
      <div
  style={{
    marginTop: "50px",
    textAlign: "center",
    opacity: 0.8,
  }}
>
  <h3>
    AI Interview Intelligence Platform
  </h3>

  <p>
    Powered by Gemini AI • Whisper AI • DeepFace • Twilio
  </p>

  <p>
    © 2026
  </p>
</div>
    </div>
  );
}

export default Dashboard;