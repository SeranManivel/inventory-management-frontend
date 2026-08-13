import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getSuppliers,
  deactivateSupplier,
} from "../services/supplierService";

function Suppliers() {

  const navigate = useNavigate();

  const [suppliers, setSuppliers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSuppliers = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getSuppliers();

      setSuppliers(data);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to load suppliers"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    loadSuppliers();

  }, []);

  const handleDeactivate = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to deactivate this supplier?"
    );

    if (!confirmed) {
      return;
    }

    try {

      await deactivateSupplier(id);

      setSuppliers(
        suppliers.map((supplier) =>
          supplier.id === id
            ? { ...supplier, active: false }
            : supplier
        )
      );

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to deactivate supplier"
      );
    }
  };

  if (loading) {

    return (
      <div className="products-page">
        <h2>Loading suppliers...</h2>
      </div>
    );
  }

  if (error) {

    return (
      <div className="products-page">
        <h2>{error}</h2>
      </div>
    );
  }

  return (

    <div className="products-page">

      {/* Header */}

      <div className="page-header">

        <div>

          <h1>Suppliers</h1>

          <p>
            Manage your inventory suppliers
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/suppliers/add")
          }
        >
          Add Supplier
        </button>

      </div>

      {/* Table */}

      {suppliers.length === 0 ? (

        <p>No suppliers found.</p>

      ) : (

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Email</th>

              <th>Phone</th>

              <th>Address</th>

              <th>Status</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {suppliers.map((supplier) => (

              <tr key={supplier.id}>

                <td>
                  {supplier.id}
                </td>

                <td>
                  {supplier.name}
                </td>

                <td>
                  {supplier.email}
                </td>

                <td>
                  {supplier.phone}
                </td>

                <td>
                  {supplier.address || "-"}
                </td>

                <td>
                  {supplier.active
                    ? "Active"
                    : "Inactive"}
                </td>

                <td>

                  <button
                    onClick={() =>
                      navigate(
                        `/suppliers/edit/${supplier.id}`
                      )
                    }
                  >
                    Edit
                  </button>

                  {supplier.active && (
                    <button
                      onClick={() =>
                        handleDeactivate(
                          supplier.id
                        )
                      }
                    >
                      Deactivate
                    </button>
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default Suppliers;