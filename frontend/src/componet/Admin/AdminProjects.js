import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        problem: '',
        solution: '',
        techStack: '',
        liveDemo: '',
        githubLink: '',
        imageUrl: '',
        featured: false
    });
    const navigate = useNavigate();

    useEffect(() => {
        const adminInfo = localStorage.getItem('adminInfo');
        if (!adminInfo) {
            navigate('/admin/login');
            return;
        }
        fetchProjects();
    }, [navigate]);

    const fetchProjects = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/projects');
            const data = await response.json();
            setProjects(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching projects:', error);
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

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddNew = () => {
        setEditingProject(null);
        setSelectedFile(null);
        setImagePreview(null);
        setFormData({
            title: '',
            description: '',
            problem: '',
            solution: '',
            techStack: '',
            liveDemo: '',
            githubLink: '',
            imageUrl: '',
            featured: false
        });
        setShowModal(true);
    };

    const handleEdit = (project) => {
        setEditingProject(project);
        setFormData(project);
        setSelectedFile(null);
        setImagePreview(null);
        setShowModal(true);
    };

    const handleSave = async () => {
        try {
            // Upload image if file is selected
            let imagePath = formData.imageUrl;
            if (selectedFile) {
                const fileFormData = new FormData();
                fileFormData.append('file', selectedFile);
                
                const uploadResponse = await fetch('http://localhost:8080/api/upload', {
                    method: 'POST',
                    body: fileFormData
                });
                
                if (uploadResponse.ok) {
                    const uploadData = await uploadResponse.json();
                    imagePath = uploadData.filePath;
                } else {
                    alert('Error uploading image');
                    return;
                }
            }
            
            const projectData = { ...formData, imageUrl: imagePath };
            const url = editingProject
                ? `http://localhost:8080/api/projects/${editingProject.id}`
                : 'http://localhost:8080/api/projects';
            
            const method = editingProject ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(projectData)
            });

            if (response.ok) {
                setShowModal(false);
                setSelectedFile(null);
                setImagePreview(null);
                fetchProjects();
            }
        } catch (error) {
            console.error('Error saving project:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this project?')) return;

        try {
            const response = await fetch(`http://localhost:8080/api/projects/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchProjects();
            }
        } catch (error) {
            console.error('Error deleting project:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminInfo');
        navigate('/');
    };

    if (loading) {
        return <div className="loading-admin">Loading projects...</div>;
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
                    <a href="/admin/projects" className="menu-item active">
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
                    <h1>Manage Projects</h1>
                    <button onClick={handleAddNew} className="btn btn-primary">
                        ➕ Add New Project
                    </button>
                </div>

                <div className="admin-table-container">
                    {projects.length === 0 ? (
                        <div className="empty-state-admin">
                            <h3>No projects yet</h3>
                            <p>Click "Add New Project" to create your first project</p>
                        </div>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Tech Stack</th>
                                    <th>Featured</th>
                                    <th>Created</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map(project => (
                                    <tr key={project.id}>
                                        <td>
                                            <img 
                                                src={project.imageUrl?.startsWith('http') ? project.imageUrl : `http://localhost:8080${project.imageUrl}`} 
                                                alt={project.title}
                                                className="project-image-preview"
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/80x60'; }}
                                            />
                                        </td>
                                        <td><strong>{project.title}</strong></td>
                                        <td>{project.techStack}</td>
                                        <td>
                                            <span className={`badge ${project.featured ? 'badge-active' : 'badge-inactive'}`}>
                                                {project.featured ? 'Yes' : 'No'}
                                            </span>
                                        </td>
                                        <td>{new Date(project.createdAt).toLocaleDateString()}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button onClick={() => handleEdit(project)} className="btn-edit">
                                                    Edit
                                                </button>
                                                <button onClick={() => handleDelete(project.id)} className="btn-delete">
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
                            <h3>{editingProject ? 'Edit Project' : 'Add New Project'}</h3>
                            
                            <div className="form-group">
                                <label>Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Project title"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Short description"
                                    required
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Problem</label>
                                <textarea
                                    name="problem"
                                    value={formData.problem}
                                    onChange={handleInputChange}
                                    placeholder="What problem does this solve?"
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Solution</label>
                                <textarea
                                    name="solution"
                                    value={formData.solution}
                                    onChange={handleInputChange}
                                    placeholder="How did you solve it?"
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Tech Stack (comma separated) *</label>
                                <input
                                    type="text"
                                    name="techStack"
                                    value={formData.techStack}
                                    onChange={handleInputChange}
                                    placeholder="React, Node.js, MongoDB"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Live Demo URL</label>
                                <input
                                    type="url"
                                    name="liveDemo"
                                    value={formData.liveDemo}
                                    onChange={handleInputChange}
                                    placeholder="https://example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>GitHub URL</label>
                                <input
                                    type="url"
                                    name="githubLink"
                                    value={formData.githubLink}
                                    onChange={handleInputChange}
                                    placeholder="https://github.com/username/repo"
                                />
                            </div>

                            <div className="form-group">
                                <label>Project Image</label>
                                {(imagePreview || formData.imageUrl) && (
                                    <img 
                                        src={imagePreview || (formData.imageUrl?.startsWith('http') ? formData.imageUrl : `http://localhost:8080${formData.imageUrl}`)}
                                        alt="Preview" 
                                        style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }}
                                    />
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    style={{ padding: '8px' }}
                                />
                                <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                    Recommended: 1200x800px image (JPG, PNG, WebP, max 5MB)
                                </small>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <input
                                        type="checkbox"
                                        name="featured"
                                        checked={formData.featured}
                                        onChange={handleInputChange}
                                    />
                                    Featured Project
                                </label>
                            </div>

                            <div className="modal-actions">
                                <button onClick={() => setShowModal(false)} className="btn-cancel">
                                    Cancel
                                </button>
                                <button onClick={handleSave} className="btn-save">
                                    {editingProject ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminProjects;
