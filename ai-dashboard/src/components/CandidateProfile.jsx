import {
  FaUser,
  FaSmile,
  FaEye,
  FaMicrophone,
  FaTrophy,
} from "react-icons/fa";

function CandidateProfile({ data }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "25px",
        borderRadius: "15px",
        color: "white",
        marginTop: "30px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
          color: "#22c55e",
        }}
      >
        Candidate Profile
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
        }}
      >
        <div>
          <FaUser />{" "}
          <strong>Name:</strong>{" "}
          {data.candidate_name}
        </div>

        <div>
          <FaSmile />{" "}
          <strong>Emotion:</strong>{" "}
          {data.emotion}
        </div>

        <div>
          <FaEye />{" "}
          <strong>Eye Contact:</strong>{" "}
          {data.eye_contact}%
        </div>

        <div>
          <FaMicrophone />{" "}
          <strong>Communication:</strong>{" "}
          {data.communication_score}%
        </div>

        <div>
          <FaTrophy />{" "}
          <strong>Final Score:</strong>{" "}
          {data.final_score}%
        </div>

        <div>
          👁️ <strong>Blink Count:</strong>{" "}
          {data.blink_count}
        </div>

        <div>
          🎯 <strong>Head Pose:</strong>{" "}
          {data.head_pose}
        </div>
      </div>
    </div>
  );
}

export default CandidateProfile;