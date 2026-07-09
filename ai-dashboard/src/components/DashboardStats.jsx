function DashboardStats({ history, data }) {
  if (!data) {
    return null;
  }

  const confidenceScore = Math.round(
    (
      data.eye_contact +
      data.communication_score +
      (100 - data.deception_risk)
    ) / 3
  );

  const stats = [
    {
      title: "Final Score",
      value: `${data.final_score}%`,
      icon: "🎯",
    },
    {
      title: "Communication",
      value: `${data.communication_score}%`,
      icon: "🗣️",
    },
    {
      title: "Lie Risk",
      value: `${data.deception_risk}%`,
      icon: "⚠️",
    },
    {
      title: "Confidence",
      value: `${confidenceScore}%`,
      icon: "💪",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px",
        marginTop: "25px",
      }}
    >
      {stats.map((item, index) => (
        <div
          key={index}
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding: "25px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow:
              "0 8px 20px rgba(0,0,0,0.25)",
          }}
        >
          <div
            style={{
              fontSize: "32px",
              marginBottom: "10px",
            }}
          >
            {item.icon}
          </div>

          <h3
            style={{
              color: "#cbd5e1",
              margin: 0,
            }}
          >
            {item.title}
          </h3>

          <h1
            style={{
              color: "white",
              marginTop: "15px",
            }}
          >
            {item.value}
          </h1>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;