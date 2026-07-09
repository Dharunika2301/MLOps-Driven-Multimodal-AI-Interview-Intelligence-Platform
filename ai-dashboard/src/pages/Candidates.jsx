import { useEffect, useState, useContext } from "react";
import axios from "axios";

import { ThemeContext } from "../context/ThemeContext";

function Candidates() {
  const [candidates, setCandidates] =
    useState([]);

  const { theme } =
    useContext(ThemeContext);

  useEffect(() => {
    axios
      .get(
        "http://127.0.0.1:5000/candidate-ranking"
      )
      .then((response) => {
        setCandidates(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const textColor =
    theme === "dark"
      ? "white"
      : "#0f172a";

  const cardBg =
    theme === "dark"
      ? "#1e293b"
      : "#ffffff";

  const getMedal = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return "🏅";
  };

  return (
    <div
      style={{
        color: textColor,
        padding: "20px",
      }}
    >
      <h1
        style={{
          marginBottom: "25px",
        }}
      >
        🏆 Candidate Ranking
      </h1>

      {candidates.length === 0 ? (
        <h2>
          No Candidates Found
        </h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(350px,1fr))",
            gap: "20px",
          }}
        >
          {candidates.map(
            (candidate) => (
              <div
                key={
                  candidate.rank
                }
                style={{
                  background:
                    cardBg,

                  padding: "25px",

                  borderRadius:
                    "20px",

                  boxShadow:
                    "0 8px 20px rgba(0,0,0,0.15)",

                  border:
                    candidate.rank ===
                    1
                      ? "2px solid gold"
                      : candidate.rank ===
                        2
                      ? "2px solid silver"
                      : candidate.rank ===
                        3
                      ? "2px solid #cd7f32"
                      : "none",
                }}
              >
                {/* Header */}

                <div
                  style={{
                    display:
                      "flex",

                    justifyContent:
                      "space-between",

                    alignItems:
                      "center",
                  }}
                >
                  <h2>
                    {
                      getMedal(
                        candidate.rank
                      )
                    }
                    {" "}
                    Rank #
                    {
                      candidate.rank
                    }
                  </h2>

                  <div
                    style={{
                      background:
                        candidate.final_score >=
                        80
                          ? "#16a34a"
                          : candidate.final_score >=
                            60
                          ? "#f59e0b"
                          : "#dc2626",

                      color:
                        "white",

                      padding:
                        "8px 15px",

                      borderRadius:
                        "20px",

                      fontWeight:
                        "bold",
                    }}
                  >
                    {
                      candidate.final_score
                    }
                    %
                  </div>
                </div>

                <hr
                  style={{
                    margin:
                      "15px 0",
                  }}
                />

                <h2>
                  👤{" "}
                  {
                    candidate.candidate_name
                  }
                </h2>

                <p>
                  🎯 Final Score:
                  {" "}
                  {
                    candidate.final_score
                  }
                  %
                </p>

                <p>
                  🎤 Communication:
                  {" "}
                  {
                    candidate.communication_score
                  }
                  %
                </p>

                <p>
                  👀 Eye Contact:
                  {" "}
                  {
                    candidate.eye_contact
                  }
                  %
                </p>

                <p>
                  ⚠️ Deception Risk:
                  {" "}
                  {
                    candidate.deception_risk
                  }
                  %
                </p>

                <p>
                  😊 Emotion:
                  {" "}
                  {
                    candidate.emotion
                  }
                </p>

                <p>
                  🎙 Voice Stress:
                  {" "}
                  {
                    candidate.voice_stress
                  }
                </p>

                <div
                  style={{
                    marginTop:
                      "20px",

                    background:
                      theme ===
                      "dark"
                        ? "#0f172a"
                        : "#f8fafc",

                    padding:
                      "15px",

                    borderRadius:
                      "12px",
                  }}
                >
                  <strong>
                    Hiring Decision:
                  </strong>

                  <div
                    style={{
                      marginTop:
                        "10px",

                      color:
                        candidate.hiring_recommendation ===
                        "STRONG HIRE"
                          ? "#22c55e"
                          : candidate.hiring_recommendation ===
                            "HIRE WITH CAUTION"
                          ? "#f59e0b"
                          : "#ef4444",

                      fontWeight:
                        "bold",

                      fontSize:
                        "18px",
                    }}
                  >
                    {
                      candidate.hiring_recommendation
                    }
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default Candidates;