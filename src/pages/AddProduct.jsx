import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../services/productService";

function AddProduct() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        description: "",
        price: "",
        quantity: "",
        categoryId: "",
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

            await createProduct({
                name: formData.name,
                sku: formData.sku,
                description: formData.description,
                price: Number(formData.price),
                quantity: Number(formData.quantity),
                categoryId: Number(formData.categoryId),
            });

            setSuccess("Product created successfully");

            setTimeout(() => {
                navigate("/products");
            }, 1000);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to create product"
            );
        }
    };

    return (
        <div className="products-page">

            <h1>Add Product</h1>

            {error && (
                <p>{error}</p>
            )}

            {success && (
                <p>{success}</p>
            )}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Product Name</label>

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
                    <label>SKU</label>

                    <input
                        type="text"
                        name="sku"
                        value={formData.sku}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Description</label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Price</label>

                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Quantity</label>

                    <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        min="0"
                        required
                    />
                </div>

                <br />

                <br />

                <div>
                    <label>Category ID</label>

                    <input
                        type="number"
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                <button type="submit">
                    Create Product
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/products")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default AddProduct;