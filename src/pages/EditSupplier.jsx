import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getSupplierById,
  updateSupplier,
} from "../services/supplierService";

function EditSupplier() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {

    const loadSupplier = async () => {

      try {

        const data = await getSupplierById(id);

        setFormData({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
        });

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data?.message ||
          "Failed to load supplier"
        );

      } finally {

        setLoading(false);
      }
    };

    loadSupplier();

  }, [id]);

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

      await updateSupplier(id, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      });

      setSuccess(
        "Supplier updated successfully"
      );

      setTimeout(() => {
        navigate("/suppliers");
      }, 1000);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to update supplier"
      );
    }
  };

  if (loading) {
    return <h2>Loading supplier...</h2>;
  }

  return (

    <div className="products-page">

      <h1>Edit Supplier</h1>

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
          />

        </div>

        <br />

        <button type="submit">
          Update Supplier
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

export default EditSupplier;