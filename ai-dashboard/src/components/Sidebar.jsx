import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBrain,
  FaChartLine,
  FaFileAlt,
  FaUsers,
  FaRobot,
  FaCog,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Sidebar() {
  const [open, setOpen] = useState(
    window.innerWidth > 768
    );

  const menuItems = [
    {
      title: "Dashboard",
      icon: <FaChartLine />,
      link: "/dashboard",
    },
      {
    title: "Upload Interview",
    icon: <FaFileAlt />,
    link: "/upload",
    },
    {
  title: "Resume AI",
  icon: <FaFileAlt />,
  link: "/resume-ai",
},
    {
      title: "Reports",
      icon: <FaFileAlt />,
      link: "/reports",
    },
    {
      title: "Candidates",
      icon: <FaUsers />,
      link: "/candidates",
    },
    
  
  
    

{
      title: "AI Insights",
      icon: <FaRobot />,
      link: "/insights",
    },
{
  title: "Compare",
  icon: "⚖️",
  link: "/compare",
},
{
      title: "Settings",
      icon: <FaCog />,
      link: "/settings",
    }
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          top: "20px",
          left: "20px",
          zIndex: 2000,
          background: "#1e293b",
          border: "none",
          color: "white",
          fontSize: "20px",
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          left: open ? "0" : "-280px",
          top: 0,
          width: "280px",
          height: "100vh",
          background:
            "linear-gradient(180deg,#0f172a,#1e293b)",
          backdropFilter: "blur(15px)",
          boxShadow:
            "5px 0 30px rgba(0,0,0,0.3)",
          transition: "0.3s",
          zIndex: 1500,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Logo Section */}
        <div
          style={{
            padding: "30px",
            borderBottom:
              "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <FaBrain
              size={32}
              color="#60a5fa"
            />

            <div>
              <h2
                style={{
                  color: "white",
                  margin: 0,
                }}
              >
                AI Interview
              </h2>

              <p
                style={{
                  color: "#94a3b8",
                  margin: 0,
                  fontSize: "13px",
                }}
              >
                Intelligence Platform
              </p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div
          style={{
            flex: 1,
            padding: "20px",
          }}
        >
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "12px",
                textDecoration: "none",
                color: "#e2e8f0",
                background:
                  "rgba(255,255,255,0.03)",
                transition: "0.3s",
              }}
            >
              {item.icon}
              {item.title}
            </Link>
          ))}
        </div>

        {/* User Section */}
        <div
          style={{
            padding: "20px",
            borderTop:
              "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              background:
                "rgba(255,255,255,0.05)",
              padding: "15px",
              borderRadius: "12px",
            }}
          >
            <h4
              style={{
                color: "white",
                margin: "0 0 5px",
              }}
            >
              Dharunika
            </h4>

            <p
              style={{
                color: "#94a3b8",
                margin: 0,
                fontSize: "12px",
              }}
            >
              AI Developer
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;