import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../Services/api"

function Dashboard() {
  const navigate = useNavigate();
  const [role , setRole ] = useState("user")
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  async function handleRefresh() {
    try {
      const response = await api.post(
        "/refresh",
        {},
      );

      // console.log(response.data);
      localStorage.setItem("token", response.data.accessToken);
      alert("Token refreshed successfully!");
    } catch (err) {
      console.error("Refresh error:", err.response?.data || err.message);
      alert("Failed to refresh token");
      navigate("/");
    }
  }


  async function getProfile() {
    try {
      const token = localStorage.getItem("token");
      // console.log("Token from localStorage:", token);

      const response = await api.get("/profile");
      // console.log("Full profile response:", response);
      // console.log("Response data:", response.data);
      // console.log("Name from response:", response.data.user.name);

      setName(response.data.user.name);
      setRole(response.data.user.role);
      // console.log(response)
      setLoading(false);
    } catch (error) {
      console.error(
        "Error fetching profile:",
        error.response?.data || error.message,
      );
      setLoading(false);
      navigate("/");
    }
  }

  async function handleLogoutAll() {
    try {
      await api.post("/api/auth/logout-all");

      localStorage.removeItem("token");

      navigate("/");
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    // console.log("useEffect running, token:", token);

    if (!token) {
      console.log("No token found, redirecting to login");
      navigate("/");
      return;
    }
    getProfile();
  }, [navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div>
        <h1>
          Dashboard this is the profile of {name} role is {role}
        </h1>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={handleLogout}
        >
          LogOut
        </button>
        <button
          type="button"
          className="btn btn-outline-success ms-2"
          onClick={handleRefresh}
        >
          Refresh Token
        </button>
        <button className="btn btn-warning" onClick={() => navigate("/admin")}>
          Go to Admin Panel
        </button>
        <button onClick={() => navigate("/change-password")}>
          Change Password
        </button>
        <button className="btn btn-danger" onClick={handleLogoutAll}>
          Logout All Devices
        </button>
      </div>
    </>
  );
}

export default Dashboard;
