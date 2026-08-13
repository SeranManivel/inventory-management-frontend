import api from "./api";

// Create stock transaction
export const createStockTransaction = async (transactionData) => {

  const response = await api.post(
    "/stock-transactions",
    transactionData
  );

  return response.data;
};


// Get all stock transactions
export const getStockTransactions = async () => {

  const response = await api.get(
    "/stock-transactions"
  );

  return response.data;
};


// Get transactions for a specific product
export const getProductTransactions = async (productId) => {

  const response = await api.get(
    `/stock-transactions/product/${productId}`
  );

  return response.data;
};