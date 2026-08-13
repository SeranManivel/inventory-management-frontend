import api from "./api";

// Get all products with pagination and sorting
export const getProducts = async (page = 0, size = 10, sort = "id,asc") => {

  const response = await api.get("/products", {
    params: {
      page,
      size,
      sort,
    },
  });

  return response.data;
};


// Search products
export const searchProducts = async (keyword) => {

  const response = await api.get("/products/search", {
    params: {
      keyword,
    },
  });

  return response.data;
};


// Get product by ID
export const getProductById = async (id) => {

  const response = await api.get(`/products/${id}`);

  return response.data;
};


// Create product
export const createProduct = async (productData) => {

  const response = await api.post(
    "/products",
    productData
  );

  return response.data;
};


// Update product
export const updateProduct = async (id, productData) => {

  const response = await api.put(
    `/products/${id}`,
    productData
  );

  return response.data;
};


// Delete product
export const deleteProduct = async (id) => {

  const response = await api.delete(
    `/products/${id}`
  );

  return response.data;
};