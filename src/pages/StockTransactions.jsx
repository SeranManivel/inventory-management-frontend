import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getStockTransactions,
} from "../services/stockTransactionService";

function StockTransactions() {

  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTransactions = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getStockTransactions();

      setTransactions(data);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to load stock transactions"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    loadTransactions();

  }, []);

  if (loading) {

    return (
      <div className="products-page">
        <h2>Loading transactions...</h2>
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

          <h1>Stock Transactions</h1>

          <p>
            View stock in and stock out history
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/stock-management")
          }
        >
          Stock Management
        </button>

      </div>

      {transactions.length === 0 ? (

        <p>
          No stock transactions found.
        </p>

      ) : (

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Product</th>

              <th>SKU</th>

              <th>Type</th>

              <th>Quantity</th>

              <th>Reference</th>

              <th>Date</th>

            </tr>

          </thead>

          <tbody>

            {transactions.map((transaction) => (

              <tr key={transaction.id}>

                <td>
                  {transaction.id}
                </td>

                <td>
                  {transaction.productName}
                </td>

                <td>
                  {transaction.sku}
                </td>

                <td>
                  {transaction.type}
                </td>

                <td>
                  {transaction.quantity}
                </td>

                <td>
                  {transaction.reference || "-"}
                </td>

                <td>
                  {transaction.transactionDate
                    ? new Date(
                        transaction.transactionDate
                      ).toLocaleString()
                    : "-"}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default StockTransactions;