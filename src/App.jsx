import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "./pages/Login";
import Register from "./pages/Register";

// Main pages
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

import Categories from "./pages/Categories";
import AddCategory from "./pages/AddCategory";
import EditCategory from "./pages/EditCategory";

import Suppliers from "./pages/Suppliers";
import AddSupplier from "./pages/AddSupplier";
import EditSupplier from "./pages/EditSupplier";

import StockManagement from "./pages/StockManagement";
import StockTransactions from "./pages/StockTransactions";

// Layout
import Layout from "./components/Layout";

// Route protection
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* =====================================
            Public Routes
        ===================================== */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =====================================
            Protected Routes
        ===================================== */}

        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >

          {/* Dashboard */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />


          {/* =================================
              ADMIN ONLY ROUTES
          ================================= */}

          {/* Products */}

          <Route
            path="/products"
            element={
              <ProtectedRoute adminOnly>
                <Products />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/add"
            element={
              <ProtectedRoute adminOnly>
                <AddProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/edit/:id"
            element={
              <ProtectedRoute adminOnly>
                <EditProduct />
              </ProtectedRoute>
            }
          />


          {/* Categories */}

          <Route
            path="/categories"
            element={
              <ProtectedRoute adminOnly>
                <Categories />
              </ProtectedRoute>
            }
          />

          <Route
            path="/categories/add"
            element={
              <ProtectedRoute adminOnly>
                <AddCategory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/categories/edit/:id"
            element={
              <ProtectedRoute adminOnly>
                <EditCategory />
              </ProtectedRoute>
            }
          />


          {/* Suppliers */}

          <Route
            path="/suppliers"
            element={
              <ProtectedRoute adminOnly>
                <Suppliers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/suppliers/add"
            element={
              <ProtectedRoute adminOnly>
                <AddSupplier />
              </ProtectedRoute>
            }
          />

          <Route
            path="/suppliers/edit/:id"
            element={
              <ProtectedRoute adminOnly>
                <EditSupplier />
              </ProtectedRoute>
            }
          />


          {/* Stock Management */}

          <Route
            path="/stock-management"
            element={
              <ProtectedRoute adminOnly>
                <StockManagement />
              </ProtectedRoute>
            }
          />

          {/* Old /stock URL */}
          <Route
            path="/stock"
            element={
              <ProtectedRoute adminOnly>
                <StockManagement />
              </ProtectedRoute>
            }
          />


          {/* Stock Transactions */}

          <Route
            path="/stock-transactions"
            element={
              <ProtectedRoute adminOnly>
                <StockTransactions />
              </ProtectedRoute>
            }
          />

        </Route>


        {/* =====================================
            Default Route
        ===================================== */}

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />


        {/* =====================================
            Unknown Route
        ===================================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;