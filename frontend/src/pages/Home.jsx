import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { 
  Database, 
  Cloud, 
  Code, 
  Server, 
  GitBranch, 
  Mail, 
  MapPin, 
  Calendar, 
  Award,
  Briefcase,
  Download,
  Linkedin,
  Send,
  ArrowRight,
  Zap,
  Workflow
} from 'lucide-react';
import { mockProjects, mockContactSubmit } from '../mock';
import './Home.css';

const Home = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission
    const result = await mockContactSubmit(formData);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 1000);
  };

  const skills = [
    { name: 'Python', icon: Code, category: 'Languages' },
    { name: 'JavaScript', icon: Code, category: 'Languages' },
    { name: 'C/C++', icon: Code, category: 'Languages' },
    { name: 'FastAPI', icon: Zap, category: 'Frameworks' },
    { name: 'Flask', icon: Server, category: 'Frameworks' },
    { name: 'Laravel', icon: Server, category: 'Frameworks' },
    { name: 'Oracle', icon: Database, category: 'Databases' },
    { name: 'PostgreSQL', icon: Database, category: 'Databases' },
    { name: 'MySQL', icon: Database, category: 'Databases' },
    { name: 'Apache Kafka', icon: Workflow, category: 'Data Tools' },
    { name: 'Apache Airflow', icon: Workflow, category: 'Data Tools' },
    { name: 'AWS', icon: Cloud, category: 'Cloud' },
  ];

  const experience = [
    {
      title: 'Data Engineer',
      company: 'Indomaret Group',
      period: 'Nov 2022 – Present',
      location: 'Jakarta, Indonesia',
      points: [
        'Designed and maintained data pipelines for 50–100 stores across Indonesia',
        'Automated data collection and ETL workflows using Python and AWS Lambda',
        'Implemented real-time streaming with Apache Kafka to enhance data reliability',
      ]
    },
    {
      title: 'System/Application Developer Intern',
      company: 'Bridgestone Tyre Indonesia',
      period: 'Oct 2021 – Apr 2022',
      location: 'Jakarta, Indonesia',
      points: [
        'Developed internal ASP.NET web applications to support operational teams',
        'Created documentation and technical reports to streamline the development cycle',
      ]
    }
  ];

  const techStack = [
    { name: 'Python', color: '#00FFD1' },
    { name: 'AWS', color: '#00FFD1' },
    { name: 'Kafka', color: '#00FFD1' },
    { name: 'PostgreSQL', color: '#00FFD1' },
    { name: 'Flask', color: '#00FFD1' },
    { name: 'Airflow', color: '#00FFD1' },
    { name: 'Git', color: '#00FFD1' },
  ];

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="portfolio-container">
      {/* Particle Background */}
      <div className="particles-bg"></div>

      {/* Navigation */}
      <header className="portfolio-header">
        <div className="header-content">
          <div className="logo">NN</div>
          <nav className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="profile-picture-container">
            <img 
              src="/profile.jpg" 
              alt="Naldo Natanael" 
              className="profile-picture"
            />
          </div>
          <div className="hero-badge">
            <MapPin size={16} />
            <span>Jakarta, Indonesia</span>
          </div>
          <h1 className="hero-title">
            Naldo Natanael
          </h1>
          <p className="hero-subtitle">
            Data Engineer | Backend Software Engineer
          </p>
          <p className="hero-tagline">
            Transforming data into insight through automation and intelligent engineering.
          </p>
          <div className="hero-buttons">
            <Button 
              className="btn-primary"
              onClick={() => window.open('https://drive.google.com/drive/folders/1wZx5JM_2thJWw4Jipn6UI4jUnHrM-Vdh?usp=sharing', '_blank')}
            >
              <Download size={20} />
              Download CV
            </Button>
            <Button 
              className="btn-secondary"
              onClick={() => window.open('https://linkedin.com/in/naldonatanael', '_blank')}
            >
              <Linkedin size={20} />
              Connect on LinkedIn
            </Button>
          </div>
        </div>
        <div className="data-stream"></div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-content">
          <h2 className="section-title">About Me</h2>
          <div className="glow-divider"></div>
          <p className="about-text">
            I'm a Data Engineer with practical experience in designing and optimizing data pipelines, 
            automation systems, and backend solutions. Since 2022, I've been part of Indomaret Group, 
            where I manage real-time data synchronization between stores and headquarters using Python, 
            AWS, and Apache Kafka. My focus is on building reliable, scalable, and efficient systems 
            that empower data-driven decision-making.
          </p>
        </div>
      </section>

      {/* Technical Skills & Tech Stack */}
      <section id="skills" className="skills-section">
        <div className="section-content">
          <h2 className="section-title">Technical Skills & Stack</h2>
          <div className="glow-divider"></div>
          
          {/* Core Skills by Category */}
          <div className="skills-grid-compact">
            {['Languages', 'Frameworks', 'Databases', 'Data Tools', 'Cloud'].map(category => (
              <div key={category} className="skill-category-compact">
                <h3 className="category-title-compact">{category}</h3>
                <div className="skill-badges">
                  {skills.filter(s => s.category === category).map((skill, idx) => (
                    <Badge key={idx} variant="outline" className="skill-badge-item">
                      <skill.icon size={16} className="skill-badge-icon" />
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Featured Tech Stack */}
          <div className="featured-stack">
            <h3 className="featured-title">Featured Technologies</h3>
            <div className="tech-logos">
              {techStack.map((tech, idx) => (
                <div key={idx} className="tech-badge-featured">
                  <Badge variant="outline" className="tech-badge-item-large">
                    {tech.name}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section id="experience" className="experience-section">
        <div className="section-content">
          <h2 className="section-title">Professional Experience</h2>
          <div className="glow-divider"></div>
          <div className="timeline">
            {experience.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot"></div>
                <Card className="experience-card">
                  <CardHeader>
                    <div className="exp-header">
                      <Briefcase className="exp-icon" size={24} />
                      <div>
                        <CardTitle className="exp-title">{exp.title}</CardTitle>
                        <CardDescription className="exp-company">{exp.company}</CardDescription>
                      </div>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-period">
                        <Calendar size={16} />
                        {exp.period}
                      </span>
                      <span className="exp-location">
                        <MapPin size={16} />
                        {exp.location}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="exp-points">
                      {exp.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-content">
          <h2 className="section-title">Projects</h2>
          <div className="glow-divider"></div>
          <div className="projects-grid">
            {mockProjects.map((project, idx) => (
              <Card key={idx} className="project-card">
                <CardHeader>
                  <CardTitle className="project-title">{project.title}</CardTitle>
                  <CardDescription className="project-desc">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="project-tech">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="tech-tag">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="education-section">
        <div className="section-content">
          <h2 className="section-title">Education & Certifications</h2>
          <div className="glow-divider"></div>
          <div className="education-grid">
            <Card className="edu-card">
              <CardHeader>
                <CardTitle className="edu-title">Bachelor of Computer Science</CardTitle>
                <CardDescription className="edu-school">Universitas Atma Jaya Yogyakarta</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="edu-period">2018 – 2022</p>
                <p className="edu-major">Major: Informatics</p>
              </CardContent>
            </Card>
            
            <Card className="cert-card">
              <CardHeader>
                <div className="cert-header">
                  <Award className="cert-icon" size={24} />
                  <CardTitle className="cert-title">Certifications</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="cert-list">
                  <li>CEFR B2 – EnglishScore Core Skills Test (2023)</li>
                  <li>Certified Secure Computer User (CSCU v2, 2018)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-content">
          <h2 className="section-title">Get In Touch</h2>
          <div className="glow-divider"></div>
          <div className="contact-container">
            <Card className="contact-card">
              <CardContent className="contact-form-wrapper">
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <Textarea
                      id="message"
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="form-textarea"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="btn-primary submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </Button>
                  {submitSuccess && (
                    <p className="success-message">Message sent successfully!</p>
                  )}
                </form>
              </CardContent>
            </Card>
            <div className="contact-info">
              <div className="contact-item">
                <Mail className="contact-icon" size={24} />
                <a href="https://linkedin.com/in/naldonatanael" target="_blank" rel="noopener noreferrer" className="contact-link">
                  linkedin.com/in/naldonatanael
                </a>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" size={24} />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="portfolio-footer">
        <div className="footer-content">
          <p>© 2025 Naldo Natanael — Designed with AI</p>
          <div className="footer-glow"></div>
        </div>
      </footer>
    </div>
  );
};

export default Home;