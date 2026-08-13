import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getProducts } from "../services/productService";
import {
  createStockTransaction,
} from "../services/stockTransactionService";

function StockManagement() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    productId: "",
    type: "STOCK_IN",
    quantity: "",
    reference: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =========================
  // Load Products
  // =========================

  useEffect(() => {

    const loadProducts = async () => {

      try {

        setLoading(true);
        setError("");

        const data = await getProducts(0, 100, "id,asc");

        setProducts(data.content || []);

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data?.message ||
          "Failed to load products"
        );

      } finally {

        setLoading(false);
      }
    };

    loadProducts();

  }, []);

  // =========================
  // Handle Input
  // =========================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // =========================
  // Submit Transaction
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.productId) {
      setError("Please select a product");
      return;
    }

    if (!formData.quantity || Number(formData.quantity) < 1) {
      setError("Quantity must be at least 1");
      return;
    }

    try {

      setSubmitting(true);

      await createStockTransaction({
        productId: Number(formData.productId),
        type: formData.type,
        quantity: Number(formData.quantity),
        reference: formData.reference.trim(),
      });

      setSuccess(
        formData.type === "STOCK_IN"
          ? "Stock added successfully"
          : "Stock removed successfully"
      );

      setFormData({
        productId: "",
        type: "STOCK_IN",
        quantity: "",
        reference: "",
      });

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to create stock transaction"
      );

    } finally {

      setSubmitting(false);
    }
  };

  if (loading) {

    return (
      <div className="products-page">
        <h2>Loading products...</h2>
      </div>
    );
  }

  return (

    <div className="products-page">

      <div className="page-header">

        <div>
          <h1>Stock Management</h1>

          <p>
            Manage stock in and stock out transactions
          </p>
        </div>

        <button
          onClick={() =>
            navigate("/stock-transactions")
          }
        >
          Transaction History
        </button>

      </div>

      {error && (
        <p>{error}</p>
      )}

      {success && (
        <p>{success}</p>
      )}

      <form onSubmit={handleSubmit}>

        {/* Product */}

        <div>

          <label>
            Product
          </label>

          <select
            name="productId"
            value={formData.productId}
            onChange={handleChange}
            required
          >

            <option value="">
              Select Product
            </option>

            {products.map((product) => (

              <option
                key={product.id}
                value={product.id}
              >
                {product.name} - {product.sku}
              </option>

            ))}

          </select>

        </div>

        <br />

        {/* Transaction Type */}

        <div>

          <label>
            Transaction Type
          </label>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >

            <option value="STOCK_IN">
              Stock In
            </option>

            <option value="STOCK_OUT">
              Stock Out
            </option>

          </select>

        </div>

        <br />

        {/* Quantity */}

        <div>

          <label>
            Quantity
          </label>

          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
            required
          />

        </div>

        <br />

        {/* Reference */}

        <div>

          <label>
            Reference
          </label>

          <input
            type="text"
            name="reference"
            value={formData.reference}
            onChange={handleChange}
            placeholder="Purchase, Sale, Return..."
          />

        </div>

        <br />

        <button
          type="submit"
          disabled={submitting}
        >
          {submitting
            ? "Processing..."
            : "Submit Transaction"}
        </button>

      </form>

    </div>
  );
}

export default StockManagement;