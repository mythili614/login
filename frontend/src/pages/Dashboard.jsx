import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [msg, setMsg] = useState("Loading...");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMsg("No token found");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/api/dashboard/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data); // debug
        setMsg(res.data.message);
      })
      .catch((err) => {
        console.error(err);
        setMsg("Unauthorized / Error");
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>{msg}</h2>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "red",
          color: "white",
          border: "none",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;