import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <div className="top-bar">
        <h2>Profile</h2>
        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>

      <div className="profile-card">
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p>Role: User</p>
      </div>
    </div>
  );
}

export default Profile;

