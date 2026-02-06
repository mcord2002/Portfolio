import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminDashboard() {
    const [stats, setStats] = useState({
        totalProjects: 0,
        totalServices: 0,
        totalMessages: 0,
        unreadMessages: 0
    });
    const [recentMessages, setRecentMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const adminInfo = localStorage.getItem('adminInfo');
        if (!adminInfo) {
            navigate('/admin/login');
            return;
        }
        fetchDashboardData();
    }, [navigate]);

    const fetchDashboardData = async () => {
        try {
            // Fetch stats
            const statsRes = await fetch('http://localhost:8080/api/dashboard/stats');
            const statsData = await statsRes.json();
            setStats(statsData);

            // Fetch recent messages
            const messagesRes = await fetch('http://localhost:8080/api/messages');
            const messagesData = await messagesRes.json();
            setRecentMessages(messagesData.slice(0, 5));

            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminInfo');
        navigate('/');
    };

    if (loading) {
        return <div className="loading-admin">Loading dashboard...</div>;
    }

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h2>Menu<span>wan</span></h2>
                    <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>Admin Panel</p>
                </div>
                <nav className="sidebar-menu">
                    <a href="/admin/dashboard" className="menu-item active">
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
                        {stats.unreadMessages > 0 && (
                            <span className="badge badge-unread" style={{ marginLeft: 'auto' }}>
                                {stats.unreadMessages}
                            </span>
                        )}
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
                    <h1>Dashboard</h1>
                    <div className="admin-user">
                        <span>Welcome, {JSON.parse(localStorage.getItem('adminInfo')).name}</span>
                    </div>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Projects</h3>
                        <div className="stat-value">{stats.totalProjects}</div>
                    </div>
                    <div className="stat-card" style={{ borderLeftColor: '#22D3EE' }}>
                        <h3>Total Services</h3>
                        <div className="stat-value">{stats.totalServices}</div>
                    </div>
                    <div className="stat-card" style={{ borderLeftColor: '#10B981' }}>
                        <h3>Total Messages</h3>
                        <div className="stat-value">{stats.totalMessages}</div>
                    </div>
                    <div className="stat-card" style={{ borderLeftColor: '#EF4444' }}>
                        <h3>Unread Messages</h3>
                        <div className="stat-value">{stats.unreadMessages}</div>
                    </div>
                </div>

                <div className="admin-table-container">
                    <div className="table-header">
                        <h2>Recent Messages</h2>
                        <a href="/admin/messages" className="btn btn-primary">View All</a>
                    </div>
                    {recentMessages.length === 0 ? (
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
                                    <th>Message</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentMessages.map(message => (
                                    <tr key={message.id}>
                                        <td>{message.name}</td>
                                        <td>{message.email}</td>
                                        <td>{message.message.substring(0, 50)}...</td>
                                        <td>{new Date(message.createdAt).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`badge ${message.read ? 'badge-read' : 'badge-unread'}`}>
                                                {message.read ? 'Read' : 'Unread'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
