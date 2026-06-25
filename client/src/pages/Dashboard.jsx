import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="card card-custom p-5 text-center">
        <h1 className="text-primary">
          Welcome {user?.name}
        </h1>

        <p className="lead">
          Personal CRM Dashboard
        </p>

        <div className="mt-4">
          <Link
            to="/contacts"
            className="btn btn-success me-3"
          >
            <i className="bi bi-people-fill"></i>
            {" "}Manage Contacts
          </Link>

          <button
            onClick={logout}
            className="btn btn-danger"
          >
            <i className="bi bi-box-arrow-right"></i>
            {" "}Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;