import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ScoreGauge({ title, value }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        textAlign: "center",
        color: "white",
        width: "220px",
      }}
    >
      <h3>{title}</h3>

      <div
        style={{
          width: "120px",
          height: "120px",
          margin: "0 auto",
        }}
      >
        <CircularProgressbar
          value={value}
          text={`${value}%`}
        />
      </div>
    </div>
  );
}

export default ScoreGauge;