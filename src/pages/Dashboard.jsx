import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getDashboard,
  getLowStockProducts,
} from "../services/dashboardService";

import DashboardCard from "../components/DashboardCard";
import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        const dashboardData = await getDashboard();
        const lowStockData = await getLowStockProducts();

        setDashboard(dashboardData);
        setLowStockProducts(lowStockData);

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data?.message ||
          "Failed to load dashboard"
        );

      } finally {

        setLoading(false);
      }
    };

    loadDashboard();

  }, []);

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="dashboard">

      <div className="dashboard-header">

        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome to Inventory Management System
          </p>
        </div>

      </div>

      <div className="dashboard-grid">

        <DashboardCard
          title="Total Products"
          value={dashboard.totalProducts}
        />

        <DashboardCard
          title="Total Categories"
          value={dashboard.totalCategories}
        />

        <DashboardCard
          title="Total Suppliers"
          value={dashboard.totalSuppliers}
        />

        <DashboardCard
          title="Low Stock Products"
          value={dashboard.lowStockProducts}
        />

        <DashboardCard
          title="Total Stock In"
          value={dashboard.totalStockIn}
        />

        <DashboardCard
          title="Total Stock Out"
          value={dashboard.totalStockOut}
        />

      </div>

      <div className="quick-actions">

        <h2>Quick Actions</h2>

        <div className="quick-actions-buttons">

          <button
            onClick={() => navigate("/products/add")}
          >
            Add Product
          </button>

          <button
            onClick={() => navigate("/categories/add")}
          >
            Add Category
          </button>

          <button
            onClick={() => navigate("/suppliers/add")}
          >
            Add Supplier
          </button>

          <button
            onClick={() => navigate("/stock-management")}
          >
            Manage Stock
          </button>

          <button
            onClick={() => navigate("/stock-transactions")}
          >
            View Transactions
          </button>

        </div>

      </div>

      <div className="low-stock-section">

        <h2>Low Stock Products</h2>

        {lowStockProducts.length === 0 ? (

          <p>No low-stock products.</p>

        ) : (

          <ul>

            {lowStockProducts.map((product) => (

              <li key={product.id}>
                {product.name} - Stock: {product.quantity}
              </li>

            ))}

          </ul>

        )}

      </div>

    </div>
  );
}

export default Dashboard;