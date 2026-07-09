import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function TruthfulnessTimeline({
  timeline,
}) {

  if (
    !timeline ||
    timeline.length === 0
  ) {
    return null;
  }

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        marginTop: "30px",
      }}
    >
      <h2>
        Truthfulness Timeline
      </h2>

      <ResponsiveContainer
        width="100%"
        height={220}
      >
        <LineChart
          data={timeline}
        >
          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="time"
          />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="risk"
            stroke="#ef4444"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TruthfulnessTimeline;