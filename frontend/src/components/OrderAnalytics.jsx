import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../services/api';
import '../styles/OrderAnalytics.css';

const OrderAnalytics = ({ refreshTrigger }) => {
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRecalculating, setIsRecalculating] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, [refreshTrigger]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ordersAPI.getAnalytics();
      setAnalytics(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRecalculate = async () => {
    setIsRecalculating(true);
    try {
      await fetchAnalytics();
    } finally {
      setIsRecalculating(false);
    }
  };

  const formatCurrency = (value) => `$${parseFloat(value || 0).toFixed(1)}`;
  const formatPercentage = (value) => `${parseFloat(value || 0).toFixed(1)}%`;

  if (loading && analytics.length === 0) return <div className="loading">Loading analytics...</div>;

  return (
    <div className="orders-section">
      <div className="section-header">
        <h2>Order Analytics</h2>
        <button className="btn-primary" onClick={handleRecalculate} disabled={isRecalculating}>
          {isRecalculating ? '⟳ Recalculating...' : ' Recalculate'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table className="analytics-table">
          <thead>
            <tr>
              <th>Order No.</th>
              <th>Gross Sales</th>
              <th>Discounts</th>
              <th>Taxes</th>
              <th>Shipping</th>
              <th>Sales</th>
              <th>Total COGS</th>
              <th>Gross Profit</th>
              <th>Gross Margin</th>
            </tr>
          </thead>
          <tbody>
            {analytics.map((row, index) => (
              <tr key={index}>
                <td className="order-number">{row.orderNumber}</td>
                <td>{formatCurrency(row.grossSales)}</td>
                <td>{formatCurrency(row.discounts)}</td>
                <td>{formatCurrency(row.taxes)}</td>
                <td>{formatCurrency(row.shipping)}</td>
                <td className="highlight-sales">{formatCurrency(row.sales)}</td>
                <td>{formatCurrency(row.totalCOGS)}</td>
                <td className="highlight-profit">{formatCurrency(row.grossProfit)}</td>
                <td className="highlight-margin">{formatPercentage(row.grossMargin)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {analytics.length === 0 && !loading && <div className="empty-state">No orders to display</div>}
    </div>
  );
};

export default OrderAnalytics;
