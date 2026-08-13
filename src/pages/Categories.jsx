import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCategories,
  deleteCategory,
} from "../services/categoryService";

function Categories() {

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCategories = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getCategories();

      setCategories(data);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to load categories"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    loadCategories();

  }, []);

  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) {
      return;
    }

    try {

      await deleteCategory(id);

      setCategories(
        categories.filter(
          (category) => category.id !== id
        )
      );

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to delete category"
      );
    }
  };

  if (loading) {

    return (
      <div className="products-page">
        <h2>Loading categories...</h2>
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

      <div className="page-header">

        <div>

          <h1>Categories</h1>

          <p>
            Manage your product categories
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/categories/add")
          }
        >
          Add Category
        </button>

      </div>

      {categories.length === 0 ? (

        <p>No categories found.</p>

      ) : (

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Category Name</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {categories.map((category) => (

              <tr key={category.id}>

                <td>
                  {category.id}
                </td>

                <td>
                  {category.name}
                </td>

                <td>

                  <button
                    onClick={() =>
                      navigate(
                        `/categories/edit/${category.id}`
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(category.id)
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

    </div>
  );
}

export default Categories;