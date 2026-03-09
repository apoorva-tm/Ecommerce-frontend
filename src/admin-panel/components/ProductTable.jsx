import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductTable = ({ products, loading, handleDelete }) => {
    const navigate = useNavigate();

    return (
        <div className="table-card">
            <div className="table-header">
                <h2>Product List</h2>
                <span className="badge">{products.length} Items</span>
            </div>

            {loading && !products.length ? (
                <div className="loading-state">Loading products...</div>
            ) : (
                <div className="table-wrapper">
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th className="text-right">Price</th>
                                <th className="text-center">Stock</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="empty-state">No products found. Add one above!</td>
                                </tr>
                            ) : (
                                products.map(product => (
                                    <tr key={product._id}>
                                        <td className="cell-image">
                                            {product.image ? (
                                                <img src={product.image} alt={product.name} className="product-thumb" />
                                            ) : (
                                                <div className="product-thumb-placeholder">NA</div>
                                            )}
                                        </td>
                                        <td className="cell-name">
                                            <strong>{product.name}</strong>
                                            <div className="product-desc-truncate">{product.description}</div>
                                        </td>
                                        <td><span className="category-tag">{product.category}</span></td>
                                        <td className="text-right font-medium">${Number(product.price).toFixed(2)}</td>
                                        <td className="text-center">
                                            <span className={`stock-badge ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-stock'}`}>
                                                {product.stock}
                                            </span>
                                        </td>
                                        <td className="cell-actions">
                                            <button onClick={() => navigate(`/products/edit/${product._id}`)} className="btn-action edit" title="Edit">
                                                ✎
                                            </button>
                                            <button onClick={() => handleDelete(product._id)} className="btn-action delete" title="Delete">
                                                ×
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ProductTable;
