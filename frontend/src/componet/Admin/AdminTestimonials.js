import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminTestimonials() {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingTestimonial, setEditingTestimonial] = useState(null);
    const [formData, setFormData] = useState({
        clientName: '',
        clientRole: '',
        feedback: '',
        avatarUrl: '',
        rating: 5,
        active: true
    });
    const navigate = useNavigate();

    useEffect(() => {
        const adminInfo = localStorage.getItem('adminInfo');
        if (!adminInfo) {
            navigate('/admin/login');
            return;
        }
        fetchTestimonials();
    }, [navigate]);

    const fetchTestimonials = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/testimonials/all');
            const data = await response.json();
            setTestimonials(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching testimonials:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : type === 'number' ? parseInt(value) : value
        });
    };

    const handleAddNew = () => {
        setEditingTestimonial(null);
        setFormData({
            clientName: '',
            clientRole: '',
            feedback: '',
            avatarUrl: '',
            rating: 5,
            active: true
        });
        setShowModal(true);
    };

    const handleEdit = (testimonial) => {
        setEditingTestimonial(testimonial);
        setFormData(testimonial);
        setShowModal(true);
    };

    const handleSave = async () => {
        try {
            const url = editingTestimonial
                ? `http://localhost:8080/api/testimonials/${editingTestimonial.id}`
                : 'http://localhost:8080/api/testimonials';
            
            const method = editingTestimonial ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setShowModal(false);
                fetchTestimonials();
            }
        } catch (error) {
            console.error('Error saving testimonial:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this testimonial?')) return;

        try {
            const response = await fetch(`http://localhost:8080/api/testimonials/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchTestimonials();
            }
        } catch (error) {
            console.error('Error deleting testimonial:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminInfo');
        navigate('/');
    };

    if (loading) {
        return <div className="loading-admin">Loading testimonials...</div>;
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
                    <a href="/admin/messages" className="menu-item">
                        <span className="menu-icon">💬</span>
                        <span>Messages</span>
                    </a>
                    <a href="/admin/testimonials" className="menu-item active">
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
                    <h1>Manage Testimonials</h1>
                    <button onClick={handleAddNew} className="btn btn-primary">
                        ➕ Add New Testimonial
                    </button>
                </div>

                <div className="admin-table-container">
                    {testimonials.length === 0 ? (
                        <div className="empty-state-admin">
                            <h3>No testimonials yet</h3>
                            <p>Click "Add New Testimonial" to create your first testimonial</p>
                        </div>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Client</th>
                                    <th>Role</th>
                                    <th>Feedback</th>
                                    <th>Rating</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {testimonials.map(testimonial => (
                                    <tr key={testimonial.id}>
                                        <td><strong>{testimonial.clientName}</strong></td>
                                        <td>{testimonial.clientRole}</td>
                                        <td>{testimonial.feedback.substring(0, 50)}...</td>
                                        <td>{'⭐'.repeat(testimonial.rating)}</td>
                                        <td>
                                            <span className={`badge ${testimonial.active ? 'badge-active' : 'badge-inactive'}`}>
                                                {testimonial.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button onClick={() => handleEdit(testimonial)} className="btn-edit">
                                                    Edit
                                                </button>
                                                <button onClick={() => handleDelete(testimonial.id)} className="btn-delete">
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
                            <h3>{editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}</h3>
                            
                            <div className="form-group">
                                <label>Client Name *</label>
                                <input
                                    type="text"
                                    name="clientName"
                                    value={formData.clientName}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Client Role</label>
                                <input
                                    type="text"
                                    name="clientRole"
                                    value={formData.clientRole}
                                    onChange={handleInputChange}
                                    placeholder="CEO at Company"
                                />
                            </div>

                            <div className="form-group">
                                <label>Feedback *</label>
                                <textarea
                                    name="feedback"
                                    value={formData.feedback}
                                    onChange={handleInputChange}
                                    placeholder="Client's feedback..."
                                    required
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Avatar URL</label>
                                <input
                                    type="url"
                                    name="avatarUrl"
                                    value={formData.avatarUrl}
                                    onChange={handleInputChange}
                                    placeholder="https://example.com/avatar.jpg"
                                />
                                <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                    Leave empty to use auto-generated avatar
                                </small>
                            </div>

                            <div className="form-group">
                                <label>Rating</label>
                                <select
                                    name="rating"
                                    value={formData.rating}
                                    onChange={handleInputChange}
                                >
                                    <option value="5">⭐⭐⭐⭐⭐ (5 stars)</option>
                                    <option value="4">⭐⭐⭐⭐ (4 stars)</option>
                                    <option value="3">⭐⭐⭐ (3 stars)</option>
                                    <option value="2">⭐⭐ (2 stars)</option>
                                    <option value="1">⭐ (1 star)</option>
                                </select>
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
                                    {editingTestimonial ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminTestimonials;
