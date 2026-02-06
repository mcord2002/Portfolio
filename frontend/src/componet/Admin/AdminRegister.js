import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Admin.css';

function AdminRegister() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        bio: '',
        skills: '',
        linkedin: '',
        github: '',
        whatsapp: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/api/admin/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    bio: formData.bio,
                    skills: formData.skills,
                    linkedin: formData.linkedin,
                    github: formData.github,
                    whatsapp: formData.whatsapp
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Registration successful! Please login.');
                navigate('/admin/login');
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch (err) {
            setError('Connection error. Please check if backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login">
            <div className="login-card" style={{ maxWidth: '600px' }}>
                <h2>📝 Admin Registration</h2>
                <p style={{ textAlign: 'center', color: '#64748B', marginBottom: '24px' }}>
                    Create your admin account
                </p>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name *</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Menuwan Kalhara"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email *</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="menuwankalhara3@gmail.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password *</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Minimum 6 characters"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength="6"
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password *</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Re-enter password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Bio</label>
                        <textarea
                            name="bio"
                            placeholder="Tell visitors about yourself..."
                            value={formData.bio}
                            onChange={handleChange}
                            rows="3"
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label>Skills (comma separated)</label>
                        <input
                            type="text"
                            name="skills"
                            placeholder="React, MERN, Java, Spring Boot"
                            value={formData.skills}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>LinkedIn Username</label>
                        <input
                            type="text"
                            name="linkedin"
                            placeholder="mcode2002"
                            value={formData.linkedin}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>GitHub Username</label>
                        <input
                            type="text"
                            name="github"
                            placeholder="mcode2002"
                            value={formData.github}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>WhatsApp Number</label>
                        <input
                            type="text"
                            name="whatsapp"
                            placeholder="0743179688"
                            value={formData.whatsapp}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>

                <p style={{ marginTop: '24px', textAlign: 'center', color: '#64748B', fontSize: '14px' }}>
                    Already have an account? <Link to="/admin/login" style={{ color: '#6366F1', fontWeight: '600' }}>Login here</Link>
                </p>
            </div>
        </div>
    );
}

export default AdminRegister;
