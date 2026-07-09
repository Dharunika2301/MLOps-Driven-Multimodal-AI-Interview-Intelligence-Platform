import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaUpload,
  FaUser,
  FaVideo,
  FaRobot,
} from "react-icons/fa";

function UploadPage() {
  const navigate = useNavigate();

  const [candidateName, setCandidateName] =
    useState("");

  const [video, setVideo] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = async () => {
    if (!candidateName.trim()) {
      alert("Please enter candidate name");
      return;
    }

    if (!video) {
      alert("Please select a video");
      return;
    }

    const formData = new FormData();

    formData.append(
      "candidate_name",
      candidateName
    );

    formData.append(
      "video",
      video
    );

    try {
      setLoading(true);

      await axios.post(
        "http://127.0.0.1:5000/upload",
        formData
      );

      setUploaded(true);

      setMessage(
        "✅ Video Uploaded Successfully"
      );

      setLoading(false);
    } catch (error) {
      console.error(error);

      setLoading(false);

      setMessage("❌ Upload Failed");
    }
  };

  const handleAnalyze = async () => {
    if (!uploaded) {
      alert(
        "Please upload the video first"
      );
      return;
    }

    try {
      setLoading(true);

      setMessage(
        "🤖 Running AI Analysis..."
      );

      await axios.post(
        "http://127.0.0.1:5000/analyze"
      );

      setLoading(false);

      setMessage(
        "✅ Analysis Completed Successfully"
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {
      console.error(error);

      setLoading(false);

      setMessage(
        "❌ Analysis Failed"
      );
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
      }}
    >
      {/* Header */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#1e293b)",
          padding: "35px",
          borderRadius: "25px",
          marginBottom: "30px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.35)",
        }}
      >
        <h1
          style={{
            fontSize: "2.4rem",
            marginBottom: "10px",
          }}
        >
          🎥 AI Interview Analysis
        </h1>

        <p
          style={{
            color: "#cbd5e1",
          }}
        >
          Upload candidate interview
          recordings and let AI evaluate
          communication skills, emotion,
          eye contact, voice stress,
          deception risk and hiring
          recommendations.
        </p>
      </div>

      {/* Candidate Details */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "20px",
          marginBottom: "25px",
        }}
      >
        <h2>
          <FaUser /> Candidate Details
        </h2>

        <input
          type="text"
          placeholder="Enter Candidate Name"
          value={candidateName}
          onChange={(e) =>
            setCandidateName(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "15px",
            borderRadius: "12px",
            border: "none",
            fontSize: "16px",
          }}
        />
      </div>

      {/* Upload Section */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <h2>
          <FaVideo /> Upload Interview
        </h2>

        <label
          style={{
            display: "block",
            marginTop: "20px",
            border:
              "2px dashed #3b82f6",
            padding: "40px",
            borderRadius: "20px",
            textAlign: "center",
            cursor: "pointer",
          }}
        >
          <FaUpload
            size={40}
            style={{
              marginBottom: "10px",
            }}
          />

          <p>
            Click Here To Select Video
          </p>

          <input
            type="file"
            accept="video/*"
            hidden
            onChange={(e) =>
              setVideo(
                e.target.files[0]
              )
            }
          />
        </label>

        {video && (
          <div
            style={{
              marginTop: "25px",
            }}
          >
            <h3>
              🎬 Video Preview
            </h3>

            <video
              width="100%"
              controls
              src={URL.createObjectURL(
                video
              )}
              style={{
                borderRadius: "15px",
                maxHeight: "450px",
              }}
            />
          </div>
        )}
      </div>

      {/* Buttons */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "25px",
        }}
      >
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            background: "#22c55e",
            border: "none",
            padding:
              "14px 28px",
            borderRadius: "12px",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Upload Video
        </button>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          style={{
            background: "#2563eb",
            border: "none",
            padding:
              "14px 28px",
            borderRadius: "12px",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Analyze Interview
        </button>
      </div>

      {/* Status Message */}

      {message && (
        <div
          style={{
            marginTop: "25px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          {message}
        </div>
      )}

      {/* Loading */}

      {loading && (
        <div
          style={{
            marginTop: "25px",
            background: "#1e293b",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h2>
            <FaRobot />
            {" "}AI Processing...
          </h2>

          <p>⏳ Blink Detection</p>
          <p>⏳ Emotion Detection</p>
          <p>⏳ Eye Contact Analysis</p>
          <p>⏳ Head Pose Detection</p>
          <p>⏳ Voice Stress Analysis</p>
          <p>⏳ Deception Risk Analysis</p>
          <p>⏳ Hiring Recommendation</p>
          <p>⏳ PDF Report Generation</p>
        </div>
      )}
    </div>
  );
}

export default UploadPage;