function MetricCard({ icon, title, value, color }) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "15px",
        padding: "25px",
        textAlign: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          fontSize: "40px",
          color: color || "#60a5fa",
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          color: "#94a3b8",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <h2
        style={{
          color: "white",
          margin: 0,
        }}
      >
        {value}
      </h2>
    </div>
  );
}

export default MetricCard;