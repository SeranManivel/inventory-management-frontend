import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProducts,
  searchProducts,
  deleteProduct,
} from "../services/productService";

function Products() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // Load Products
  // =========================

  const loadProducts = async (pageNumber = 0) => {

    try {

      setLoading(true);
      setError("");

      const data = await getProducts(
        pageNumber,
        10,
        "id,asc"
      );

      setProducts(data.content || []);

      setPage(data.number);
      setTotalPages(data.totalPages);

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

  // =========================
  // Load first page
  // =========================

  useEffect(() => {

    loadProducts(0);

  }, []);

  // =========================
  // Search Products
  // =========================

  const handleSearch = async () => {

    if (!search.trim()) {

      await loadProducts(0);

      return;
    }

    try {

      setLoading(true);
      setError("");

      const data = await searchProducts(search);

      setProducts(
        Array.isArray(data)
          ? data
          : data.content || []
      );

      setPage(0);
      setTotalPages(0);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to search products"
      );

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // Delete Product
  // =========================

  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {

      await deleteProduct(id);

      setProducts(
        products.filter(
          (product) => product.id !== id
        )
      );

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to delete product"
      );
    }
  };

  // =========================
  // Loading
  // =========================

  if (loading) {

    return (
      <div className="products-page">
        <h2>Loading products...</h2>
      </div>
    );
  }

  // =========================
  // Error
  // =========================

  if (error) {

    return (
      <div className="products-page">
        <h2>{error}</h2>
      </div>
    );
  }

  // =========================
  // UI
  // =========================

  return (

    <div className="products-page">

      {/* Header */}

      <div className="page-header">

        <div>
          <h1>Products</h1>

          <p>
            Manage your inventory products
          </p>
        </div>

        {/* Search */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button onClick={handleSearch}>
            Search
          </button>

        </div>

        {/* Add Product */}

        <button
          onClick={() =>
            navigate("/products/add")
          }
        >
          Add Product
        </button>

      </div>

      {/* Products Table */}

      {products.length === 0 ? (

        <p>No products found.</p>

      ) : (

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>SKU</th>

              <th>Price</th>

              <th>Quantity</th>

              <th>Category</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr key={product.id}>

                <td>
                  {product.id}
                </td>

                <td>
                  {product.name}
                </td>

                <td>
                  {product.sku}
                </td>

                <td>
                  ₹ {product.price}
                </td>

                <td>
                  {product.quantity}
                </td>

                <td>
                  {product.categoryName}
                </td>

                <td>

                  <button
                    onClick={() =>
                      navigate(
                        `/products/edit/${product.id}`
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(product.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

      {/* Pagination */}

      {totalPages > 1 && (

        <div className="pagination">

          <button
            disabled={page === 0}
            onClick={() =>
              loadProducts(page - 1)
            }
          >
            Previous
          </button>

          <span>
            Page {page + 1} of {totalPages}
          </span>

          <button
            disabled={
              page === totalPages - 1
            }
            onClick={() =>
              loadProducts(page + 1)
            }
          >
            Next
          </button>

        </div>

      )}

    </div>
  );
}

export default Products;