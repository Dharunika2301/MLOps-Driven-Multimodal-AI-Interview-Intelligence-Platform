import { useState } from "react";
import {
  FaBell,
  FaSearch,
  FaDownload,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  const currentDate = new Date().toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const [searchTerm, setSearchTerm] =
    useState("");

  const [showNotifications, setShowNotifications] =
    useState(false);

  const notifications = [
    "Interview completed for Dharunika",
    "AI report generated successfully",
    "High eye-contact score detected",
  ];

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background:
          "rgba(15, 23, 42, 0.9)",
        backdropFilter: "blur(15px)",
        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
        padding: "18px 30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {/* Left Side */}
        <div>
          <h2
            style={{
              color: "white",
              margin: 0,
            }}
          >
            AI Interview Intelligence Platform
          </h2>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "5px",
            }}
          >
            {currentDate}
          </p>
        </div>

        {/* Search Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background:
              "rgba(255,255,255,0.05)",
            padding: "12px 15px",
            borderRadius: "12px",
            minWidth: "320px",
          }}
        >
          <FaSearch
            color="#94a3b8"
          />

          <input
            type="text"
            placeholder="Search candidates..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            style={{
              marginLeft: "10px",
              border: "none",
              outline: "none",
              background:
                "transparent",
              color: "white",
              width: "100%",
            }}
          />
        </div>

        {/* Right Side */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          {/* Download Button */}

          {/* Notification Bell */}
          
          {/* User */}
          <div
            style={{
              display: "flex",
              alignItems:
                "center",
              gap: "10px",
            }}
          >
            <FaUserCircle
              size={35}
              color="#60a5fa"
            />

            <div>
              <div
                style={{
                  color:
                    "white",
                  fontWeight:
                    "600",
                }}
              >
                Dharunika
              </div>

              <div
                style={{
                  color:
                    "#94a3b8",
                  fontSize:
                    "12px",
                }}
              >
                AI Developer
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Result Preview */}
      {searchTerm && (
        <div
          style={{
            marginTop: "15px",
            color: "#60a5fa",
          }}
        >
          Searching for:
          {" "}
          {searchTerm}
        </div>
      )}
    </div>
  );
}

export default Navbar;