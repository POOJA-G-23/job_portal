import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/user/admin/applications"
    );
    setApplications(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/user/admin/update/${id}`,
      { status }
    );
    fetchApplications();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard">
      <div className="top-bar">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <div className="grid">
        {applications.map(app => (
          <div className="card" key={app.id}>
            <h4>{app.name}</h4>
            <p>{app.email}</p>
            <p><b>Role:</b> {app.role}</p>

            <span className={`badge ${app.status}`}>
              {app.status}
            </span>

            {/* VIEW RESUME */}
            <a
              href={`http://localhost:5000/uploads/${app.resume}`}
              target="_blank"
              rel="noreferrer"
              style={{ display: "block", marginTop: "10px" }}
            >
              View Resume
            </a>

            <div className="action-btn">
              <button onClick={() => updateStatus(app.id, "approved")}>
                Approve
              </button>
              <button onClick={() => updateStatus(app.id, "rejected")}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;









