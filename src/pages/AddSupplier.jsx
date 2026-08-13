import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createSupplier } from "../services/supplierService";

function AddSupplier() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    try {

      await createSupplier({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      });

      setSuccess(
        "Supplier created successfully"
      );

      setTimeout(() => {
        navigate("/suppliers");
      }, 1000);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to create supplier"
      );
    }
  };

  return (

    <div className="products-page">

      <h1>Add Supplier</h1>

      {error && (
        <p>{error}</p>
      )}

      {success && (
        <p>{success}</p>
      )}

      <form onSubmit={handleSubmit}>

        <div>

          <label>Supplier Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter supplier name"
            required
          />

        </div>

        <br />

        <div>

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="supplier@example.com"
            required
          />

        </div>

        <br />

        <div>

          <label>Phone</label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />

        </div>

        <br />

        <div>

          <label>Address</label>

          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter supplier address"
          />

        </div>

        <br />

        <button type="submit">
          Create Supplier
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/suppliers")
          }
        >
          Cancel
        </button>

      </form>

    </div>
  );
}

export default AddSupplier;