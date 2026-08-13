import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createCategory } from "../services/categoryService";

function AddCategory() {

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    try {

      await createCategory({
        name: name.trim(),
      });

      setSuccess(
        "Category created successfully"
      );

      setTimeout(() => {
        navigate("/categories");
      }, 1000);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to create category"
      );
    }
  };

  return (

    <div className="products-page">

      <h1>Add Category</h1>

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
            placeholder="Enter category name"
            required
          />

        </div>

        <br />

        <button type="submit">
          Create Category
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

export default AddCategory;