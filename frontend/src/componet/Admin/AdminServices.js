import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        icon: '',
        active: true
    });
    const navigate = useNavigate();

    useEffect(() => {
        const adminInfo = localStorage.getItem('adminInfo');
        if (!adminInfo) {
            navigate('/admin/login');
            return;
        }
        fetchServices();
    }, [navigate]);

    const fetchServices = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/services/all');
            const data = await response.json();
            setServices(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching services:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleAddNew = () => {
        setEditingService(null);
        setFormData({
            title: '',
            description: '',
            icon: '💼',
            active: true
        });
        setShowModal(true);
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData(service);
        setShowModal(true);
    };

    const handleSave = async () => {
        try {
            const url = editingService
                ? `http://localhost:8080/api/services/${editingService.id}`
                : 'http://localhost:8080/api/services';
            
            const method = editingService ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setShowModal(false);
                fetchServices();
            }
        } catch (error) {
            console.error('Error saving service:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;

        try {
            const response = await fetch(`http://localhost:8080/api/services/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchServices();
            }
        } catch (error) {
            console.error('Error deleting service:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminInfo');
        navigate('/');
    };

    if (loading) {
        return <div className="loading-admin">Loading services...</div>;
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
                    <a href="/admin/services" className="menu-item active">
                        <span className="menu-icon">🛠</span>
                        <span>Services</span>
                    </a>
                    <a href="/admin/messages" className="menu-item">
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
                    <h1>Manage Services</h1>
                    <button onClick={handleAddNew} className="btn btn-primary">
                        ➕ Add New Service
                    </button>
                </div>

                <div className="admin-table-container">
                    {services.length === 0 ? (
                        <div className="empty-state-admin">
                            <h3>No services yet</h3>
                            <p>Click "Add New Service" to create your first service</p>
                        </div>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Icon</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map(service => (
                                    <tr key={service.id}>
                                        <td style={{ fontSize: '32px' }}>{service.icon}</td>
                                        <td><strong>{service.title}</strong></td>
                                        <td>{service.description.substring(0, 60)}...</td>
                                        <td>
                                            <span className={`badge ${service.active ? 'badge-active' : 'badge-inactive'}`}>
                                                {service.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button onClick={() => handleEdit(service)} className="btn-edit">
                                                    Edit
                                                </button>
                                                <button onClick={() => handleDelete(service.id)} className="btn-delete">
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

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h3>{editingService ? 'Edit Service' : 'Add New Service'}</h3>
                            
                            <div className="form-group">
                                <label>Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Service title"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Service description"
                                    required
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Icon (Emoji) *</label>
                                <input
                                    type="text"
                                    name="icon"
                                    value={formData.icon}
                                    onChange={handleInputChange}
                                    placeholder="🌍"
                                    required
                                />
                                <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                    Examples: 🌍 🧩 🛒 🎓 💼 🚀
                                </small>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <input
                                        type="checkbox"
                                        name="active"
                                        checked={formData.active}
                                        onChange={handleInputChange}
                                    />
                                    Active (Show on website)
                                </label>
                            </div>

                            <div className="modal-actions">
                                <button onClick={() => setShowModal(false)} className="btn-cancel">
                                    Cancel
                                </button>
                                <button onClick={handleSave} className="btn-save">
                                    {editingService ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminServices;
