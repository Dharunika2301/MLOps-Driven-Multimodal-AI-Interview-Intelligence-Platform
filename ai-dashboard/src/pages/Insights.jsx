import { useEffect, useState, useContext } from "react";
import axios from "axios";

import { ThemeContext } from "../context/ThemeContext";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Insights() {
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

  if (history.length === 0) {
    return (
      <div
        style={{
          color:
            theme === "dark"
              ? "white"
              : "#0f172a",
          padding: "30px",
        }}
      >
        Loading AI Insights...
      </div>
    );
  }

  const totalCandidates = history.length;

  const averageScore = (
    history.reduce(
      (sum, item) =>
        sum + item.final_score,
      0
    ) / totalCandidates
  ).toFixed(1);

  const averageRisk = (
    history.reduce(
      (sum, item) =>
        sum + item.deception_risk,
      0
    ) / totalCandidates
  ).toFixed(1);

  const averageCommunication = (
    history.reduce(
      (sum, item) =>
        sum + item.communication_score,
      0
    ) / totalCandidates
  ).toFixed(1);

  const highestScore = Math.max(
    ...history.map(
      (item) => item.final_score
    )
  );

  const lowestScore = Math.min(
    ...history.map(
      (item) => item.final_score
    )
  );

  const scoreChartData = history.map(
    (candidate) => ({
      name:
        candidate.candidate_name,
      score:
        candidate.final_score,
    })
  );

  const emotionCount = {};

  history.forEach((candidate) => {
    const emotion =
      candidate.emotion ||
      "unknown";

    emotionCount[emotion] =
      (emotionCount[emotion] || 0) + 1;
  });

  const emotionData =
    Object.entries(
      emotionCount
    ).map(([key, value]) => ({
      name: key,
      value,
    }));

  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
  ];

  const cardBg =
    theme === "dark"
      ? "linear-gradient(135deg,#1e293b,#334155)"
      : "linear-gradient(135deg,#ffffff,#f1f5f9)";

  const textColor =
    theme === "dark"
      ? "white"
      : "#0f172a";

  return (
    <div
      style={{
        color: textColor,
        padding: "20px",
      }}
    >
      <h1>
        🤖 AI Insights Dashboard
      </h1>

      {/* KPI Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <InsightCard
          title="Candidates"
          value={totalCandidates}
          theme={theme}
        />

        <InsightCard
          title="Average Score"
          value={`${averageScore}%`}
          theme={theme}
        />

        <InsightCard
          title="Highest Score"
          value={`${highestScore}%`}
          theme={theme}
        />

        <InsightCard
          title="Lowest Score"
          value={`${lowestScore}%`}
          theme={theme}
        />

        <InsightCard
          title="Average Risk"
          value={`${averageRisk}%`}
          theme={theme}
        />

        <InsightCard
          title="Avg Communication"
          value={`${averageCommunication}%`}
          theme={theme}
        />
      </div>

      {/* Performance Chart */}

      <div
        style={{
          background: cardBg,
          padding: "25px",
          borderRadius: "20px",
          marginTop: "30px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2>
          Candidate Performance
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart
            data={scoreChartData}
          >
            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="score"
              fill="#3b82f6"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Emotion Distribution */}

      <div
        style={{
          background: cardBg,
          padding: "25px",
          borderRadius: "20px",
          marginTop: "30px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2>
          Emotion Distribution
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <PieChart>
            <Pie
              data={emotionData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {emotionData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* AI Summary */}

      <div
        style={{
          background: cardBg,
          padding: "25px",
          borderRadius: "20px",
          marginTop: "30px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2>
          AI Hiring Summary
        </h2>

        <p>
          Total Interviews:
          {" "}
          {totalCandidates}
        </p>

        <p>
          Average Candidate Score:
          {" "}
          {averageScore}%
        </p>

        <p>
          Average Deception Risk:
          {" "}
          {averageRisk}%
        </p>

        <p>
          Average Communication:
          {" "}
          {averageCommunication}%
        </p>

        <p>
          Top Candidate Score:
          {" "}
          {highestScore}%
        </p>
      </div>
    </div>
  );
}

function InsightCard({
  title,
  value,
  theme,
}) {
  return (
    <div
      style={{
        background:
          theme === "dark"
            ? "linear-gradient(135deg,#1e293b,#334155)"
            : "linear-gradient(135deg,#ffffff,#f1f5f9)",

        color:
          theme === "dark"
            ? "white"
            : "#0f172a",

        padding: "25px",
        borderRadius: "20px",
        textAlign: "center",

        boxShadow:
          "0 8px 20px rgba(0,0,0,0.15)",
      }}
    >
      <h3
        style={{
          color:
            theme === "dark"
              ? "#cbd5e1"
              : "#475569",
        }}
      >
        {title}
      </h3>

      <h1>{value}</h1>
    </div>
  );
}

export default Insights;