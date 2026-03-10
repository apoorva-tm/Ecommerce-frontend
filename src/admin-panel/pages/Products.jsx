import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ProductTable from '../components/ProductTable';
import './Products.css';

const API_URL = 'https://apoorva-ecom-be-601301135282.us-central1.run.app/api/products';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setProducts(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch products: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            setLoading(true);
            await axios.delete(`${API_URL}/${id}`);
            fetchProducts();
        } catch (err) {
            setError('Failed to delete product: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-container">
            <header className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
                <div>
                    <h1>Product Administration</h1>
                    <p>Manage your e-commerce catalog</p>
                </div>
                <button onClick={() => navigate('/products/add')} className="btn-primary" style={{ flex: 'none' }}>
                    + Add New Product
                </button>
            </header>

            {error && <div className="toast-error">{error}</div>}

            <div className="admin-content">
                <ProductTable 
                    products={products} 
                    loading={loading} 
                    handleDelete={handleDelete} 
                />
            </div>
        </div>
    );
};

export default Products;
