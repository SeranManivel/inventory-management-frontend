import api from "./api";

export const getDashboard = async () => {
  const response = await api.get("/dashboard");
  return response.data;
};

export const getLowStockProducts = async () => {
  const response = await api.get("/dashboard/low-stock");
  return response.data;
};