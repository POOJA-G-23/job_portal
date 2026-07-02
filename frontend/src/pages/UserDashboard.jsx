import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function UserDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [jobRole, setJobRole] = useState("");
  const [about, setAbout] = useState("");
  const [resume, setResume] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/user/applications/${user.id}`
    );
    setApplications(res.data);
  };

  const submitApplication = async (e) => {
    e.preventDefault();

    if (!jobRole || !about || !resume) {
      alert("Fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("userId", user.id);
    formData.append("role", jobRole);
    formData.append("about", about);
    formData.append("resume", resume);

    await axios.post(
      "http://localhost:5000/api/user/apply",
      formData
    );

    alert("Application Submitted");
    setJobRole("");
    setAbout("");
    setResume(null);
    fetchApplications();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard">
      <div className="top-bar">
        <h2>User Dashboard</h2>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      {/* APPLY JOB */}
      <div className="card">
        <h3>Apply for Job</h3>

        <form onSubmit={submitApplication}>
          <input
            placeholder="Job Role"
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
          />

          <textarea
            placeholder="About you"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />

          <label>Upload your resume</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResume(e.target.files[0])}
          />

          <button type="submit">Submit Application</button>
        </form>
      </div>

      {/* APPLICATION STATUS */}
      <h3>Your Applications</h3>

      {applications.length === 0 && <p>No applications yet</p>}

      <div className="grid">
        {applications.map((app, index) => (
          <div className="card" key={index}>
            <h4>{app.role}</h4>
            <span className={`badge ${app.status}`}>
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserDashboard;











