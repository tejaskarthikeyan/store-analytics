import React, { useState, useEffect } from 'react';
import ProductsTable from './components/ProductsTable';
import OrderAnalytics from './components/OrderAnalytics';
import { ordersAPI } from './services/api';
import './styles/App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initializeDatabase = async () => {
      try {
        const response = await ordersAPI.getAll();
        if (response.data.length === 0) {
          await ordersAPI.initialize();
          console.log('✅ Database initialized');
        }
        setInitialized(true);
      } catch (error) {
        try {
          await ordersAPI.initialize();
          console.log('✅ Database initialized');
        } catch (initError) {
          console.error('Could not initialize:', initError.message);
        }
        setInitialized(true);
      }
    };

    initializeDatabase();
  }, []);

  const handleProductsChanged = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  if (!initialized) {
    return <div className="loading-screen">Initializing...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1> Store Analytics</h1>
          <p>Manage products and view order analytics.</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <section className="section">
            <ProductsTable onProductsChanged={handleProductsChanged} />
          </section>

          <section className="section">
            <OrderAnalytics refreshTrigger={refreshTrigger} />
          </section>
        </div>
      </main>

      
    </div>
  );
}

export default App;
