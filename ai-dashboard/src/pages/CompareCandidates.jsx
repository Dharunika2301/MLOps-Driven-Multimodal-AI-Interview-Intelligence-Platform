import { useEffect, useState } from "react";
import axios from "axios";

function CompareCandidates() {
  const [candidates, setCandidates] =
    useState([]);

  const [selectedA, setSelectedA] =
    useState("");

  const [selectedB, setSelectedB] =
    useState("");

  useEffect(() => {
    axios
      .get(
        "http://127.0.0.1:5000/candidate-comparison"
      )
      .then((response) => {
        setCandidates(response.data);

        if (
          response.data.length >= 2
        ) {
          setSelectedA(
            response.data[0]
              .candidate_name
          );

          setSelectedB(
            response.data[1]
              .candidate_name
          );
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  if (candidates.length < 2) {
    return (
      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Need at least 2 candidates
        for comparison.
      </div>
    );
  }

  const candidateA =
    candidates.find(
      (c) =>
        c.candidate_name ===
        selectedA
    );

  const candidateB =
    candidates.find(
      (c) =>
        c.candidate_name ===
        selectedB
    );

  if (!candidateA || !candidateB) {
    return null;
  }

  const winner =
    candidateA.final_score >
    candidateB.final_score
      ? candidateA
      : candidateB;

return (
  <div
    style={{
      padding: "30px",
      color: "white",
    }}
  >
    <h1>
      ⚖️ Candidate Comparison
    </h1>

    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      <select
        value={selectedA}
        onChange={(e) =>
          setSelectedA(
            e.target.value
          )
        }
      >
        {candidates.map(
          (candidate) => (
            <option
              key={
                candidate.candidate_name
              }
              value={
                candidate.candidate_name
              }
            >
              {
                candidate.candidate_name
              }
            </option>
          )
        )}
      </select>

      <select
        value={selectedB}
        onChange={(e) =>
          setSelectedB(
            e.target.value
          )
        }
      >
        {candidates.map(
          (candidate) => (
            <option
              key={
                candidate.candidate_name
              }
              value={
                candidate.candidate_name
              }
            >
              {
                candidate.candidate_name
              }
            </option>
          )
        )}
      </select>
    </div>

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "1fr 100px 1fr",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <CandidateCard
        candidate={candidateA}
      />

      <h1
        style={{
          textAlign: "center",
        }}
      >
        VS
      </h1>

      <CandidateCard
        candidate={candidateB}
      />
    </div>

    <div
      style={{
        marginTop: "30px",
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <h2>
        Detailed Comparison
      </h2>

      <ComparisonRow
        title="Final Score"
        a={
          candidateA.final_score
        }
        b={
          candidateB.final_score
        }
      />

      <ComparisonRow
        title="Communication"
        a={
          candidateA.communication_score
        }
        b={
          candidateB.communication_score
        }
      />

      <ComparisonRow
        title="Eye Contact"
        a={
          candidateA.eye_contact
        }
        b={
          candidateB.eye_contact
        }
      />

      <ComparisonRow
        title="Lie Risk"
        a={
          candidateA.deception_risk
        }
        b={
          candidateB.deception_risk
        }
      />
    </div>

    <div
      style={{
        marginTop: "30px",
        background:
          "linear-gradient(135deg,#14532d,#22c55e)",
        padding: "25px",
        borderRadius: "20px",
        textAlign: "center",
      }}
    >
      <h2>
        🏆 Winner:
        {" "}
        {winner.candidate_name}
      </h2>

      <h3>
        Score:
        {" "}
        {winner.final_score}%
      </h3>
    </div>
  </div>
);
}
function ComparisonRow({
  title,
  a,
  b,
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        padding: "10px 0",
        borderBottom:
          "1px solid #334155",
      }}
    >
      <strong>{title}</strong>

      <span>{a}</span>

      <span>{b}</span>
    </div>
  );
}
function CandidateCard({ candidate }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        textAlign: "center",
      }}
    >
      <h2>
        👤 {candidate.candidate_name}
      </h2>

      <h1
        style={{
          color: "#22c55e",
        }}
      >
        {candidate.final_score}%
      </h1>

      <p>
        Communication: {candidate.communication_score}%
      </p>

      <p>
        Eye Contact: {candidate.eye_contact}%
      </p>

      <p>
        Lie Risk: {candidate.deception_risk}%
      </p>

      <p>
        {candidate.hiring_recommendation}
      </p>
    </div>
  );
}
export default CompareCandidates;