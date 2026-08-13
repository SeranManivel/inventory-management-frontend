import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getCategoryById,
  updateCategory,
} from "../services/categoryService";

function EditCategory() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {

    const loadCategory = async () => {

      try {

        const data = await getCategoryById(id);

        setName(data.name || "");

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data?.message ||
          "Failed to load category"
        );

      } finally {

        setLoading(false);
      }
    };

    loadCategory();

  }, [id]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    try {

      await updateCategory(id, {
        name: name.trim(),
      });

      setSuccess(
        "Category updated successfully"
      );

      setTimeout(() => {
        navigate("/categories");
      }, 1000);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to update category"
      );
    }
  };

  if (loading) {
    return <h2>Loading category...</h2>;
  }

  return (

    <div className="products-page">

      <h1>Edit Category</h1>

      {error && (
        <p>{error}</p>
      )}

      {success && (
        <p>{success}</p>
      )}

      <form onSubmit={handleSubmit}>

        <div>

          <label>
            Category Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

        </div>

        <br />

        <button type="submit">
          Update Category
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/categories")
          }
        >
          Cancel
        </button>

      </form>

    </div>
  );
}

export default EditCategory;