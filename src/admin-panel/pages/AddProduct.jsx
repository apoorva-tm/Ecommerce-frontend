import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import './Products.css';

const API_URL = 'https://apoorva-ecom-be-601301135282.us-central1.run.app/api/products';

const AddProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);
    
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', stock: '', category: '', image: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditing) {
            fetchProduct();
        }
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}/${id}`);
            const product = response.data;
            setFormData({
                name: product.name,
                description: product.description,
                price: product.price,
                stock: product.stock,
                category: product.category,
                image: product.image || ''
            });
            setError('');
        } catch (err) {
            setError('Failed to fetch product details: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            if (isEditing) {
                await axios.put(`${API_URL}/${id}`, formData);
            } else {
                await axios.post(API_URL, formData);
            }
            navigate('/products');
        } catch (err) {
            setError('Failed to save product: ' + err.message);
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/products');
    };

    return (
        <div className="admin-container">
            <header className="admin-header" style={{ textAlign: 'left' }}>
                <button onClick={handleCancel} className="btn-secondary" style={{ marginBottom: '1rem', padding: '0.4rem 1rem' }}>
                    &larr; Back to Products
                </button>
                <h1>{isEditing ? 'Edit Product' : 'Add New Product'}</h1>
                <p>Fill in the details below</p>
            </header>

            {error && <div className="toast-error">{error}</div>}

            <div className="admin-content">
                <ProductForm 
                    formData={formData} 
                    handleInputChange={handleInputChange} 
                    handleSubmit={handleSubmit} 
                    loading={loading} 
                    isEditing={isEditing} 
                    handleCancel={handleCancel} 
                />
            </div>
        </div>
    );
};

export default AddProduct;
