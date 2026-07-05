import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "../css/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleCreateResume = () => {
    navigate("/resume");
  };

  const handleMyResume = () => {
    navigate("/my-resume");
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>Resume Builder</h2>

        <div className="nav-right">
          <span>👤 {user?.name}</span>

          <Button
            text="Logout"
            onClick={handleLogout}
          />
        </div>
      </nav>

      <div className="dashboard-content">

        <h1>Welcome, {user?.name} 👋</h1>

        <p>Create and manage your professional resumes.</p>

        <div className="dashboard-cards">

          <div className="card">
            <h2>Create Resume</h2>

            <p>Create a new professional resume.</p>

            <Button
              text="Create"
              onClick={handleCreateResume}
            />
          </div>

          <div className="card">
            <h2>My Resume</h2>

            <p>View and edit your saved resume.</p>

            <Button
              text="View"
              onClick={handleMyResume}
            />
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;