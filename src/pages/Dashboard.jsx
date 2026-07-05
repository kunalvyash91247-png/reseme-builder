import Button from "../components/Button";
import "../css/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/";
  };

  return (
    <div className="dashboard">

      <nav className="navbar">
        <h2>Auth App</h2>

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
        <p>You have successfully logged in.</p>
      </div>

    </div>
  );
}

export default Dashboard;