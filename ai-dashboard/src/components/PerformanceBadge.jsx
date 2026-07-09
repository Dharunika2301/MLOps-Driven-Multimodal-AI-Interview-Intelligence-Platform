function PerformanceBadge({ score }) {
  let badge = "";
  let bgColor = "";

  if (score >= 90) {
    badge = "🏆 Excellent Performer";
    bgColor = "#22c55e";
  } else if (score >= 80) {
    badge = "🥈 Good Performer";
    bgColor = "#3b82f6";
  } else if (score >= 70) {
    badge = "🥉 Average Performer";
    bgColor = "#f59e0b";
  } else {
    badge = "⚠ Needs Improvement";
    bgColor = "#ef4444";
  }

  return (
    <div
      style={{
        background: bgColor,
        color: "white",
        padding: "15px",
        borderRadius: "12px",
        marginTop: "20px",
        textAlign: "center",
        fontSize: "20px",
        fontWeight: "bold",
      }}
    >
      {badge}
    </div>
  );
}

export default PerformanceBadge;