import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function EmotionTimeline({ timeline }) {

  if (
    !timeline ||
    timeline.length === 0
  ) {
    return null;
  }

  const emotionMap = {
    happy: 5,
    surprise: 4,
    neutral: 3,
    sad: 2,
    fear: 1,
    angry: 0,
  };

  const chartData = timeline.map(
    (item) => ({
      time: item.time,
      emotion:
        emotionMap[
          item.emotion
        ] || 0,
      label: item.emotion,
    })
  );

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
        Emotion Timeline
      </h2>

      <ResponsiveContainer
        width="100%"
        height={220}
      >
        <LineChart
          data={chartData}
        >
          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="time"
          />

          <YAxis
            ticks={[
              0, 1, 2, 3, 4, 5,
            ]}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="emotion"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EmotionTimeline;