import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Portfolio.css';

function Portfolio() {
    const [projects, setProjects] = useState([]);
    const [services, setServices] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitStatus, setSubmitStatus] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Fetch Projects
            const projectsRes = await fetch('http://localhost:8080/api/projects');
            const projectsData = await projectsRes.json();
            setProjects(projectsData);

            // Fetch Services
            const servicesRes = await fetch('http://localhost:8080/api/services');
            const servicesData = await servicesRes.json();
            setServices(servicesData);

            // Fetch Testimonials
            const testimonialsRes = await fetch('http://localhost:8080/api/testimonials');
            const testimonialsData = await testimonialsRes.json();
            setTestimonials(testimonialsData);

            // Fetch Profile
            const profileRes = await fetch('http://localhost:8080/api/admin/public');
            if (profileRes.ok) {
                const profileData = await profileRes.json();
                setProfile(profileData);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setSubmitStatus(''), 3000);
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            setSubmitStatus('error');
        }
    };

    return (
        <div className="portfolio">
            {/* Navbar */}
            <nav className="navbar">
                <div className="container">
                    <Link to="/" className="logo">
                        Menu<span>wan</span>
                    </Link>
                    <ul className="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#contact" className="nav-cta">Contact</a></li>
                      
                    </ul>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text fade-in">
                            <h1>Hi, I'm Menuwan <span className="wave">👋</span></h1>
                            <h2>Web Developer & UI Designer</h2>
                            <p>
                                I build modern, fast & user-friendly websites for businesses.
                                Passionate about turning ideas into real digital products.
                            </p>
                            <div className="hero-buttons">
                                <a href="#projects" className="btn btn-primary">View My Work</a>
                                <a href="#contact" className="btn btn-outline">Contact Me</a>
                            </div>
                        </div>
                        <div className="hero-image fade-in">
                            <img 
                                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=500&fit=crop" 
                                alt="Developer workspace" 
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="section">
                <div className="container">
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">Get to know me better</p>
                    
                    <div className="about-content">
                        <div className="about-image">
                            <img 
                                src={profile?.profileImage ? (profile.profileImage.startsWith('http') ? profile.profileImage : `http://localhost:8080${profile.profileImage}`) : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"} 
                                alt="Menuwan Kalhara"
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"; }}
                            />
                        </div>
                        <div className="about-text">
                            <h3>Passionate Web Developer</h3>
                            <p>
                                {profile?.bio || "I'm a passionate web developer focused on building clean, responsive and creative websites. I love turning ideas into real digital products and helping businesses grow online."}
                            </p>
                            <p>
                                With expertise in modern web technologies, I create solutions that are not just functional but also beautiful and user-friendly.
                            </p>
                            <div className="skills-grid">
                                {(profile?.skills?.split(',') || ['React', 'MERN', 'Java', 'Spring Boot', 'MySQL', 'UI/UX']).map((skill, index) => (
                                    <div key={index} className="skill-badge">{skill.trim()}</div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="section" style={{ background: 'var(--bg-light)' }}>
                <div className="container">
                    <h2 className="section-title">My Projects</h2>
                    <p className="section-subtitle">Check out my recent work</p>
                    
                    {projects.length === 0 ? (
                        <div className="empty-state">
                            <h3>No projects yet</h3>
                            <p>Projects will be displayed here once added</p>
                        </div>
                    ) : (
                        <div className="projects-grid">
                            {projects.slice(0, 6).map(project => (
                                <div key={project.id} className="project-card">
                                    <img 
                                        src={project.imageUrl ? (project.imageUrl.startsWith('http') ? project.imageUrl : `http://localhost:8080${project.imageUrl}`) : "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"} 
                                        alt={project.title} 
                                        className="project-image"
                                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"; }}
                                    />
                                    <div className="project-info">
                                        <h3>{project.title}</h3>
                                        <p>{project.description}</p>
                                        <div className="tech-stack">
                                            {project.techStack?.split(',').map((tech, index) => (
                                                <span key={index} className="tech-tag">{tech.trim()}</span>
                                            ))}
                                        </div>
                                        <div className="project-links">
                                            {project.liveDemo && (
                                                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                                    Live Demo
                                                </a>
                                            )}
                                            {project.githubLink && (
                                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                                                    GitHub
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="section">
                <div className="container">
                    <h2 className="section-title">Services</h2>
                    <p className="section-subtitle">What I can do for you</p>
                    
                    {services.length === 0 ? (
                        <div className="services-grid">
                            <div className="service-card">
                                <div className="service-icon">🌍</div>
                                <h3>Website Development</h3>
                                <p>Custom websites built with modern technologies</p>
                            </div>
                            <div className="service-card">
                                <div className="service-icon">🧩</div>
                                <h3>Admin Panels</h3>
                                <p>Easy-to-use admin dashboards for content management</p>
                            </div>
                            <div className="service-card">
                                <div className="service-icon">🛒</div>
                                <h3>E-commerce Sites</h3>
                                <p>Full-featured online stores with payment integration</p>
                            </div>
                            <div className="service-card">
                                <div className="service-icon">🎓</div>
                                <h3>Student Projects</h3>
                                <p>Academic projects and assignments support</p>
                            </div>
                        </div>
                    ) : (
                        <div className="services-grid">
                            {services.map(service => (
                                <div key={service.id} className="service-card">
                                    <div className="service-icon">{service.icon || '💼'}</div>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Why Choose Me */}
            <section className="section" style={{ background: 'var(--bg-light)' }}>
                <div className="container">
                    <h2 className="section-title">Why Choose Me</h2>
                    <p className="section-subtitle">What makes me different</p>
                    
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-icon">✅</div>
                            <h4>Clean & Modern Design</h4>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">⚡</div>
                            <h4>Fast Delivery</h4>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">📱</div>
                            <h4>Mobile-Friendly</h4>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">🤝</div>
                            <h4>Client-Focused</h4>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            {testimonials.length > 0 && (
                <section className="section">
                    <div className="container">
                        <h2 className="section-title">Testimonials</h2>
                        <p className="section-subtitle">What clients say about me</p>
                        
                        <div className="testimonials-grid">
                            {testimonials.map(testimonial => (
                                <div key={testimonial.id} className="testimonial-card">
                                    <p className="testimonial-text">"{testimonial.feedback}"</p>
                                    <div className="testimonial-author">
                                        <img 
                                            src={testimonial.avatarUrl || "https://ui-avatars.com/api/?name=" + testimonial.clientName} 
                                            alt={testimonial.clientName} 
                                            className="author-avatar"
                                        />
                                        <div className="author-info">
                                            <h4>{testimonial.clientName}</h4>
                                            <p>{testimonial.clientRole || 'Client'}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Contact Section */}
            <section id="contact" className="section contact-section">
                <div className="container">
                    <h2 className="section-title">Let's Build Something Amazing Together 🚀</h2>
                    <p className="section-subtitle">Get in touch with me</p>
                    
                    <div className="contact-content">
                        <div className="contact-info">
                            <h3>Contact Information</h3>
                            <div className="contact-item">
                                <span className="contact-item-icon">📧</span>
                                <div>
                                    <h4>Email</h4>
                                    <p>menuwankalhara3@gmail.com</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-item-icon">📱</span>
                                <div>
                                    <h4>WhatsApp</h4>
                                    <p>0785293811</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-item-icon">🔗</span>
                                <div>
                                    <h4>LinkedIn</h4>
                                    <p>https://www.linkedin.com/in/menuwan-kalhara-537572324?utm_source=share_via&utm_content=profile&utm_medium=member_ios</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-item-icon">💻</span>
                                <div>
                                    <h4>GitHub</h4>
                                    <p>https://github.com/mcord2002</p>
                                </div>
                            </div>
                        </div>

                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Your name"
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="your@email.com"
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea 
                                    name="message" 
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    placeholder="Your message here..."
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                Send Message
                            </button>
                            {submitStatus === 'success' && (
                                <p style={{ color: '#22D3EE', marginTop: '16px', textAlign: 'center' }}>
                                    ✅ Message sent successfully!
                                </p>
                            )}
                            {submitStatus === 'error' && (
                                <p style={{ color: '#EF4444', marginTop: '16px', textAlign: 'center' }}>
                                    ❌ Error sending message. Please try again.
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-about">
                            <h3>Menuwan Kalhara</h3>
                            <p>Web Developer & UI Designer passionate about creating beautiful and functional websites.</p>
                            <div className="social-links">
                                <a href="https://www.linkedin.com/in/menuwan-kalhara-537572324?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="social-icon">💼</a>
                                <a href="https://github.com/mcord2002" target="_blank" rel="noopener noreferrer" className="social-icon">💻</a>
                                <a href="mailto:menuwankalhara3@gmail.com" className="social-icon">📧</a>
                                <a href="https://wa.me/0785293811" target="_blank" rel="noopener noreferrer" className="social-icon">📱</a>
                            </div>
                        </div>
                        <div className="footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#about">About</a></li>
                                <li><a href="#projects">Projects</a></li>
                                <li><a href="#services">Services</a></li>
                            </ul>
                        </div>
                        <div className="footer-links">
                            <h4>Admin</h4>
                            <Link to="/admin/login" className="admin-login-btn">
                                🔐 Login to Admin Panel
                            </Link>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2026 Menuwan Kalhara. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Portfolio;
