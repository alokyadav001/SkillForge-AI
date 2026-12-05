
import { useState } from "react";
import {
  Brain,
  FileText,
  Target,
  TrendingUp,
  GraduationCap,
  Upload,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [file, setFile] = useState(null);

  const features = [
    {
      icon: FileText,
      title: "Resume Analysis",
      description: "Upload your resume and let AI identify your technical skills."
    },
    {
      icon: Target,
      title: "Skill Gap Analysis",
      description: "Compare your skills with your dream job requirements."
    },
    {
      icon: TrendingUp,
      title: "Career Prediction",
      description: "Discover career categories that match your skill profile."
    },
    {
      icon: GraduationCap,
      title: "Learning Roadmap",
      description: "Get a personalized roadmap to improve your skills."
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          <Brain size={30} />
          SkillForge <span>AI</span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#analyzer" onClick={() => setMenuOpen(false)}>Resume Analyzer</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </div>

        <a href="#analyzer" className="nav-button">Get Started</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="tag">
            <Sparkles size={16} /> AI POWERED CAREER INTELLIGENCE
          </div>

          <h1>
            Build Your Skills.<br />
            <span>Forge Your Future.</span>
          </h1>

          <p>
            Discover your strengths, identify skill gaps, and create
            a personalized learning roadmap to achieve your dream career.
          </p>

          <div className="hero-buttons">
            <a href="#analyzer" className="primary-button">
              Analyze My Resume <ArrowRight size={18} />
            </a>
            <a href="#features" className="secondary-button">
              Explore Features
            </a>
          </div>

          <div className="hero-points">
            <span><CheckCircle size={17} /> AI-powered analysis</span>
            <span><CheckCircle size={17} /> Personalized roadmap</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="brain-icon">
              <Brain size={76} />
            </div>
            <h2>Your Career, Powered by AI</h2>
            <p>Analyze. Improve. Succeed.</p>
            <div className="visual-stats">
              <div>
                <strong>01</strong>
                <span>Analyze</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Discover</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Grow</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything You Need to Grow</h2>
          <p>Smart tools to help you become career-ready.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  <Icon size={30} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#analyzer">Explore <ArrowRight size={16} /></a>
              </div>
            );
          })}
        </div>
      </section>

      <section className="analyzer-section" id="analyzer">
        <div className="section-heading">
          <span>START YOUR JOURNEY</span>
          <h2>Analyze Your Resume</h2>
          <p>Upload your resume to begin your career analysis.</p>
        </div>

        <div className="upload-card">
          <div className="upload-icon">
            <Upload size={38} />
          </div>

          <h3>Upload Your Resume</h3>
          <p>Choose your resume in PDF or DOCX format.</p>

          <label className="upload-button">
            Choose Resume
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />
          </label>

          {file && <p className="file-name">{file.name}</p>}

          <p className="upload-note">Maximum file size: 5 MB</p>
        </div>
      </section>

      <section className="about-section" id="about">
        <div>
          <span>ABOUT SKILLFORGE AI</span>
          <h2>Your Skills Are Your Future.</h2>
          <p>
            SkillForge AI helps students and fresh graduates understand
            their current skills and prepare for the careers they want.
            Our goal is to make career development smarter and more accessible.
          </p>
        </div>
        <div className="about-icon">
          <GraduationCap size={90} />
        </div>
      </section>

      <footer>
        <a href="#home" className="logo">
          <Brain size={24} /> SkillForge <span>AI</span>
        </a>
        <p>© 2026 SkillForge AI. Built for your future.</p>
      </footer>
    </div>
  );
}

export default App;
