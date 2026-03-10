import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Orders.css';

const API_URL = 'https://apoorva-ecom-be-601301135282.us-central1.run.app/api/orders';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setOrders(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch orders: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await axios.put(`${API_URL}/${id}`, { status: newStatus });
            setOrders(orders.map(order => 
                order._id === id ? { ...order, status: newStatus } : order
            ));
        } catch (err) {
            setError('Failed to update order status: ' + err.message);
        }
    };

    const getStatusBadgeClass = (status) => {
        switch(status) {
            case 'Pending': return 'status-badge pending';
            case 'Processing': return 'status-badge processing';
            case 'Shipped': return 'status-badge shipped';
            case 'Delivered': return 'status-badge delivered';
            case 'Cancelled': return 'status-badge cancelled';
            default: return 'status-badge';
        }
    };

    return (
        <div className="admin-container">
            <header className="admin-header">
                <h1>Order Dashboard</h1>
                <p>Monitor and fulfill customer orders</p>
            </header>

            {error && <div className="toast-error">{error}</div>}

            <div className="table-card">
                <div className="table-header">
                    <h2>Recent Orders</h2>
                    <span className="badge">{orders.length} Total</span>
                </div>

                {loading ? (
                    <div className="loading-state">Loading orders...</div>
                ) : orders.length === 0 ? (
                    <div className="empty-state">No orders found.</div>
                ) : (
                    <div className="orders-grid">
                        {orders.map(order => (
                            <div key={order._id} className="order-card">
                                <div className="order-card-header">
                                    <div>
                                        <div className="order-id">Order #{order._id.substring(order._id.length - 6).toUpperCase()}</div>
                                        <div className="order-date">{new Date(order.createdAt).toLocaleDateString()}</div>
                                    </div>
                                    <div className="order-status-container">
                                        <select 
                                            value={order.status} 
                                            onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                            className={getStatusBadgeClass(order.status)}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="order-customer">
                                    <strong>{order.customerName}</strong>
                                    <div className="customer-details">
                                        <span className="icon">📞</span> {order.phone}
                                    </div>
                                    <div className="customer-details">
                                        <span className="icon">📍</span> {order.address}
                                    </div>
                                </div>

                                <div className="order-items">
                                    <h4>Items ({order.items.length})</h4>
                                    <ul className="items-list">
                                        {order.items.map((item, index) => (
                                            <li key={index} className="item-row">
                                                <div className="item-info">
                                                    <span className="item-qty">{item.quantity}x</span>
                                                    <span className="item-name">{item.productName}</span>
                                                </div>
                                                <div className="item-price">${(item.price * item.quantity).toFixed(2)}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="order-footer">
                                    <span className="total-label">Total Amount</span>
                                    <span className="total-value">${order.totalPrice.toFixed(2)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
