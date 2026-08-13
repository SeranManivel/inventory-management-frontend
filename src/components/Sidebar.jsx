import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {

  const { role, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = role === "ADMIN";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">

      <h2 className="sidebar-title">
        Inventory
      </h2>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard">
          Dashboard
        </NavLink>

        {isAdmin && (
          <>
            <NavLink to="/products">
              Products
            </NavLink>

            <NavLink to="/categories">
              Categories
            </NavLink>

            <NavLink to="/suppliers">
              Suppliers
            </NavLink>

            <NavLink to="/stock-management">
              Stock Management
            </NavLink>

            <NavLink to="/stock-transactions">
              Stock Transactions
            </NavLink>
          </>
        )}

      </nav>

      <div className="sidebar-bottom">

        <div className="user-role">
          Role: {role || "USER"}
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;