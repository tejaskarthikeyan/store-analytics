import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { productsAPI } from '../services/api';
import '../styles/ProductsTable.css';

const ProductsTable = ({ onProductsChanged }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    productId: '',
    title: '',
    category: '',
    unitPrice: '',
    cogs: ''
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll();
      setProducts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (data) => {
    const errors = {};
    if (!data.productId?.trim()) errors.productId = 'Product ID required';
    if (!data.title?.trim()) errors.title = 'Title required';
    if (!data.category?.trim()) errors.category = 'Category required';
    const price = parseFloat(data.unitPrice);
    if (isNaN(price) || price <= 0) errors.unitPrice = 'Price must be > 0';
    const cogsValue = parseFloat(data.cogs);
    if (isNaN(cogsValue) || cogsValue <= 0) errors.cogs = 'COGS must be > 0';
    return errors;
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ productId: '', title: '', category: '', unitPrice: '', cogs: '' });
    setFormErrors({});
    setShowModal(true);
  };

  const handleEditClick = (product) => {
    setEditingId(product.productId);
    setFormData({
      productId: product.productId,
      title: product.title,
      category: product.category,
      unitPrice: product.unitPrice.toString(),
      cogs: product.cogs.toString()
    });
    setFormErrors({});
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingId) {
        const updateData = {
          title: formData.title,
          category: formData.category,
          unitPrice: parseFloat(formData.unitPrice),
          cogs: parseFloat(formData.cogs)
        };
        await productsAPI.update(editingId, updateData);
        setProducts(prevProducts =>
          prevProducts.map(p => p.productId === editingId
 ? { ...p, ...updateData } : p)
        );
      } else {
        const newProduct = {
          productId: formData.productId,
          title: formData.title,
          category: formData.category,
          unitPrice: parseFloat(formData.unitPrice),
          cogs: parseFloat(formData.cogs)
        };
        const response = await productsAPI.create(newProduct);
        setProducts([...products, response.data]);
      }
      setError(null);
      setShowModal(false);
      onProductsChanged();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="products-section">
      <div className="section-header">
        <h2>Products</h2>
        <button className="btn-primary" onClick={handleAddClick} disabled={isSubmitting}>
          Add product
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Unit Price</th>
              <th>COGS</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>{product.title}</td>
                <td>
                  <span
                    className={`category-badge category-${product.category.toLowerCase()}`}
                  >
                    {product.category}
                  </span>
                </td>

                <td>${product.unitPrice}</td>
                <td>${product.cogs}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEditClick(product)}>✎</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={showModal} title={editingId ? 'Edit Product' : 'Add New Product'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit} className="product-form">
          {!editingId && (
            <div className="form-group">
              <label>Product ID</label>
              <input type="text" name="productId" value={formData.productId} onChange={handleInputChange} placeholder="e.g., P1009" disabled={editingId !== null} />
              {formErrors.productId && <span className="form-error">{formErrors.productId}</span>}
            </div>
          )}
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g., T-Shirt" />
            {formErrors.title && <span className="form-error">{formErrors.title}</span>}
          </div>
          <div className="form-group">
            <label>Category</label>
            <input type="text" name="category" value={formData.category} onChange={handleInputChange} placeholder="e.g., Apparel" />
            {formErrors.category && <span className="form-error">{formErrors.category}</span>}
          </div>
          <div className="form-group">
            <label>Unit Price ($)</label>
            <input type="number" name="unitPrice" value={formData.unitPrice} onChange={handleInputChange} placeholder="e.g., 25.00" step="0.01" min="0" />
            {formErrors.unitPrice && <span className="form-error">{formErrors.unitPrice}</span>}
          </div>
          <div className="form-group">
            <label>COGS ($)</label>
            <input type="number" name="cogs" value={formData.cogs} onChange={handleInputChange} placeholder="e.g., 10.00" step="0.01" min="0" />
            {formErrors.cogs && <span className="form-error">{formErrors.cogs}</span>}
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setShowModal(false)} disabled={isSubmitting}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductsTable;
