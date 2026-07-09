import { useState } from "react";
import axios from "axios";

function ResumeQuestions() {
  const [resume, setResume] = useState(null);
  const [questions, setQuestions] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQuestions = async () => {
    if (!resume) {
      alert("Please upload a resume first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/generate-questions",
        formData
      );

      setQuestions(response.data.questions);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Failed to generate questions");
    }
  };
  const startInterview = async () => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/start-interview",
      {
        phone_number: "+919788750085"
      }
    );

    alert("Interview Call Started");
    console.log(response.data);

  } catch (error) {
    console.error(error);
    alert("Failed to start interview");
  }
};

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#1e293b)",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "30px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            marginBottom: "10px",
          }}
        >
          📄 Resume AI Question Generator
        </h1>

        <p
          style={{
            color: "#94a3b8",
          }}
        >
          Upload a resume and automatically
          generate interview questions based
          on the candidate's skills and
          experience.
        </p>
      </div>

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "20px",
          marginBottom: "30px",
        }}
      >
        <h2>Upload Resume</h2>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setResume(e.target.files[0])
          }
          style={{
            marginTop: "15px",
          }}
        />

        {resume && (
          <div
            style={{
              marginTop: "15px",
              color: "#22c55e",
            }}
          >
            ✅ {resume.name}
          </div>
        )}

        <button
          onClick={generateQuestions}
          disabled={loading}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {loading
            ? "Generating..."
            : "Generate Questions"}
        </button>
      </div>

      {questions && (
  <div
    style={{
      background: "#1e293b",
      padding: "25px",
      borderRadius: "20px",
    }}
  >
    <h2>
      🤖 AI Generated Interview Questions
    </h2>

    <pre
      style={{
        marginTop: "20px",
        whiteSpace: "pre-wrap",
        lineHeight: "1.8",
        color: "white",
        fontSize: "15px",
      }}
    >
      {questions}
    </pre>
    <button
  onClick={startInterview}
  style={{
    marginTop: "20px",
    padding: "12px 25px",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  Start Interview Call
</button>
  </div>
)}
    </div>
  );
}

export default ResumeQuestions;