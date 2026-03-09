import React from 'react';

const ProductForm = ({ formData, handleInputChange, handleSubmit, loading, isEditing, handleCancel }) => {
    return (
        <div className="form-card">
            <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="product-form">
                <div className="form-row">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Product Title" />
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <input type="text" name="category" value={formData.category} onChange={handleInputChange} required placeholder="Electronics, Clothing, etc." />
                    </div>
                </div>

                <div className="form-group full-width">
                    <label>Description</label>
                    <textarea name="description" value={formData.description} onChange={handleInputChange} required placeholder="Detailed product description..." rows="3"></textarea>
                </div>

                <div className="form-row">
                    <div className="form-group flex-1">
                        <label>Price ($)</label>
                        <input type="number" name="price" value={formData.price} onChange={handleInputChange} required min="0" step="0.01" />
                    </div>
                    <div className="form-group flex-1">
                        <label>Stock</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} required min="0" />
                    </div>
                </div>

                <div className="form-group full-width">
                    <label>Image URL</label>
                    <input type="url" name="image" value={formData.image} onChange={handleInputChange} placeholder="https://example.com/image.jpg" />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Add Product')}
                    </button>
                    <button type="button" className="btn-secondary" onClick={handleCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;
