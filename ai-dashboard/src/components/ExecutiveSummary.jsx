function ExecutiveSummary({ data }) {
  return (
    <div
      style={{
        background:
          "linear-gradient(135deg,#1e293b,#334155)",
        padding: "25px",
        borderRadius: "20px",
        marginTop: "20px",
      }}
    >
      <h2>
        Executive Summary
      </h2>

      <p>
        Candidate maintained
        {" "}
        {data.eye_contact}% eye contact.
      </p>

      <p>
        Voice Stress:
        {" "}
        {data.voice_stress}
      </p>

      <p>
        Emotion:
        {" "}
        {data.emotion}
      </p>

      <p>
        Deception Risk:
        {" "}
        {data.deception_risk}%
      </p>

      <p>
        Final Score:
        {" "}
        {data.final_score}/100
      </p>
    </div>
  );
}

export default ExecutiveSummary;