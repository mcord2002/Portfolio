import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminProfile() {
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        bio: '',
        skills: '',
        linkedin: '',
        github: '',
        whatsapp: '',
        profileImage: ''
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const adminInfo = localStorage.getItem('adminInfo');
        if (!adminInfo) {
            navigate('/admin/login');
            return;
        }
        fetchProfile();
    }, [navigate]);

    const fetchProfile = async () => {
        try {
            const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
            const response = await fetch(`http://localhost:8080/api/admin/profile/${adminInfo.id}`);
            const data = await response.json();
            setProfile(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching profile:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
            
            // If file is selected, upload it first
            let imagePath = profile.profileImage;
            if (selectedFile) {
                const formData = new FormData();
                formData.append('file', selectedFile);
                
                const uploadResponse = await fetch('http://localhost:8080/api/upload', {
                    method: 'POST',
                    body: formData
                });
                
                if (uploadResponse.ok) {
                    const uploadData = await uploadResponse.json();
                    imagePath = uploadData.filePath;
                } else {
                    setMessage('Error uploading image');
                    setSaving(false);
                    return;
                }
            }
            
            // Update profile with image path
            const updatedProfile = { ...profile, profileImage: imagePath };
            const response = await fetch(`http://localhost:8080/api/admin/profile/${adminInfo.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProfile)
            });

            if (response.ok) {
                setMessage('Profile updated successfully!');
                setProfile(updatedProfile);
                setSelectedFile(null);
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Error updating profile');
            }
        } catch (error) {
            setMessage('Error updating profile: ' + error.message);
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminInfo');
        navigate('/');
    };

    if (loading) {
        return <div className="loading-admin">Loading profile...</div>;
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
                    <a href="/admin/testimonials" className="menu-item">
                        <span className="menu-icon">⭐</span>
                        <span>Testimonials</span>
                    </a>
                    <a href="/admin/profile" className="menu-item active">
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
                    <h1>Profile Settings</h1>
                </div>

                <div className="admin-table-container">
                    {message && (
                        <div className={message.includes('success') ? 'success-message' : 'error-message'}>
                            {message}
                        </div>
                    )}

                    <div className="profile-image-section">
                        {imagePreview || profile.profileImage ? (
                            <img 
                                src={imagePreview || `http://localhost:8080${profile.profileImage}`} 
                                alt="Profile" 
                                className="profile-image-preview"
                                onError={(e) => { e.target.style.display = 'none'; }}
                            />
                        ) : (
                            <div className="profile-image-placeholder">
                                {profile.name ? profile.name.charAt(0).toUpperCase() : '👤'}
                            </div>
                        )}
                        <p style={{ marginTop: '16px', color: '#64748B', fontSize: '14px' }}>
                            {selectedFile ? `Selected: ${selectedFile.name}` : 'Upload a profile image below'}
                        </p>
                    </div>

                    <form onSubmit={handleSave}>
                        <div className="form-group">
                            <label>Profile Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                style={{ padding: '8px' }}
                            />
                            <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                Recommended: 400x400px image (JPG, PNG, WebP, max 5MB)
                            </small>
                        </div>

                        <div className="form-group">
                            <label>Full Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={profile.name || ''}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email *</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email || ''}
                                onChange={handleInputChange}
                                disabled
                                style={{ background: '#F3F4F6', cursor: 'not-allowed' }}
                            />
                            <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                Email cannot be changed
                            </small>
                        </div>

                        <div className="form-group">
                            <label>Bio</label>
                            <textarea
                                name="bio"
                                value={profile.bio || ''}
                                onChange={handleInputChange}
                                placeholder="Tell visitors about yourself..."
                                rows="4"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label>Skills (comma separated)</label>
                            <input
                                type="text"
                                name="skills"
                                value={profile.skills || ''}
                                onChange={handleInputChange}
                                placeholder="React, Node.js, Java, Spring Boot, MongoDB"
                            />
                            <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                Separate skills with commas
                            </small>
                        </div>

                        <div className="form-group">
                            <label>LinkedIn Username</label>
                            <input
                                type="text"
                                name="linkedin"
                                value={profile.linkedin || ''}
                                onChange={handleInputChange}
                                placeholder="mcode2002"
                            />
                            <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                Your LinkedIn username only (not full URL)
                            </small>
                        </div>

                        <div className="form-group">
                            <label>GitHub Username</label>
                            <input
                                type="text"
                                name="github"
                                value={profile.github || ''}
                                onChange={handleInputChange}
                                placeholder="mcode2002"
                            />
                            <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                Your GitHub username only (not full URL)
                            </small>
                        </div>

                        <div className="form-group">
                            <label>WhatsApp Number</label>
                            <input
                                type="text"
                                name="whatsapp"
                                value={profile.whatsapp || ''}
                                onChange={handleInputChange}
                                placeholder="0743179688"
                            />
                            <small style={{ color: '#64748B', marginTop: '4px', display: 'block' }}>
                                Your WhatsApp contact number
                            </small>
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={saving}>
                            {saving ? 'Saving...' : '💾 Save Changes'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}

export default AdminProfile;
