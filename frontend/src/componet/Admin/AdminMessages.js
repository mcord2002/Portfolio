import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminMessages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const adminInfo = localStorage.getItem('adminInfo');
        if (!adminInfo) {
            navigate('/admin/login');
            return;
        }
        fetchMessages();
    }, [navigate]);

    const fetchMessages = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/messages');
            const data = await response.json();
            setMessages(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching messages:', error);
            setLoading(false);
        }
    };

    const handleView = (message) => {
        setSelectedMessage(message);
        if (!message.read) {
            markAsRead(message.id);
        }
    };

    const markAsRead = async (id) => {
        try {
            await fetch(`http://localhost:8080/api/messages/${id}/read`, {
                method: 'PUT'
            });
            fetchMessages();
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this message?')) return;

        try {
            const response = await fetch(`http://localhost:8080/api/messages/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                setSelectedMessage(null);
                fetchMessages();
            }
        } catch (error) {
            console.error('Error deleting message:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminInfo');
        navigate('/');
    };

    if (loading) {
        return <div className="loading-admin">Loading messages...</div>;
    }

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h2>Menu<span>wan</span></h2>
                    <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>Admin Panel</p>
                </div>
                <nav className="sidebar-menu">
                    <a href="/admin/dashboard" className="menu-item">
                        <span className="menu-icon">📊</span>
                        <span>Dashboard</span>
                    </a>
                    <a href="/admin/projects" className="menu-item">
                        <span className="menu-icon">🧩</span>
                        <span>Projects</span>
                    </a>
                    <a href="/admin/services" className="menu-item">
                        <span className="menu-icon">🛠</span>
                        <span>Services</span>
                    </a>
                    <a href="/admin/messages" className="menu-item active">
                        <span className="menu-icon">💬</span>
                        <span>Messages</span>
                    </a>
                    <a href="/admin/testimonials" className="menu-item">
                        <span className="menu-icon">⭐</span>
                        <span>Testimonials</span>
                    </a>
                    <a href="/admin/profile" className="menu-item">
                        <span className="menu-icon">👤</span>
                        <span>Profile</span>
                    </a>
                </nav>
                <button onClick={handleLogout} className="btn logout-btn">
                    <span className="menu-icon">🚪</span>
                    <span>Logout</span>
                </button>
            </aside>

            <main className="admin-main">
                <div className="admin-header">
                    <h1>Messages</h1>
                    <div className="admin-user">
                        <span>{messages.filter(m => !m.read).length} Unread</span>
                    </div>
                </div>

                <div className="admin-table-container">
                    {messages.length === 0 ? (
                        <div className="empty-state-admin">
                            <h3>No messages yet</h3>
                            <p>Messages from your contact form will appear here</p>
                        </div>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Message Preview</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {messages.map(message => (
                                    <tr key={message.id} style={{ fontWeight: message.read ? 'normal' : 'bold' }}>
                                        <td>{message.name}</td>
                                        <td>{message.email}</td>
                                        <td>{message.message.substring(0, 50)}...</td>
                                        <td>{new Date(message.createdAt).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`badge ${message.read ? 'badge-read' : 'badge-unread'}`}>
                                                {message.read ? 'Read' : 'Unread'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button onClick={() => handleView(message)} className="btn-view">
                                                    View
                                                </button>
                                                <button onClick={() => handleDelete(message.id)} className="btn-delete">
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {selectedMessage && (
                    <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
                        <div className="modal" onClick={(e) => e.stopPropagation()}>
                            <h3>Message Details</h3>
                            
                            <div style={{ marginBottom: '20px' }}>
                                <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '4px' }}>From</p>
                                <p style={{ fontSize: '16px', fontWeight: '600' }}>{selectedMessage.name}</p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '4px' }}>Email</p>
                                <p style={{ fontSize: '16px' }}>
                                    <a href={`mailto:${selectedMessage.email}`} style={{ color: '#6366F1' }}>
                                        {selectedMessage.email}
                                    </a>
                                </p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '4px' }}>Date</p>
                                <p style={{ fontSize: '16px' }}>
                                    {new Date(selectedMessage.createdAt).toLocaleString()}
                                </p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '8px' }}>Message</p>
                                <div style={{ 
                                    background: '#F8FAFC', 
                                    padding: '16px', 
                                    borderRadius: '8px',
                                    lineHeight: '1.6'
                                }}>
                                    {selectedMessage.message}
                                </div>
                            </div>

                            <div className="modal-actions">
                                <button 
                                    onClick={() => window.location.href = `mailto:${selectedMessage.email}?subject=Re: Your message`}
                                    className="btn-save"
                                >
                                    📧 Reply via Email
                                </button>
                                <button onClick={() => setSelectedMessage(null)} className="btn-cancel">
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminMessages;
