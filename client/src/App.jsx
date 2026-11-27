
import './App.css';
import { useState } from 'react';
import ResumeForm from './pages/resume';
import ResumePreview from './pages/resumePreview';

function App() {
  const [page, setPage] = useState('home');
  const [resumeData, setResumeData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    skills: '',
    experience: '',
    summary: ''
  });

  function showResumeForm() {
    setPage('form');
  }

  function showPreview(data) {
    setResumeData(data);
    setPage('preview');
  }

  if (page === 'form') {
    return (
      <ResumeForm
        initialData={resumeData}
        onBack={() => setPage('home')}
        onSubmit={showPreview}
      />
    );
  }

  if (page === 'preview') {
    return (
      <ResumePreview
        data={resumeData}
        onBack={() => setPage('form')}
      />
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Resume<span>Builder</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#templates">Templates</a>
          <a href="#about">About</a>
          <button className="login-btn" type="button" onClick={showResumeForm}>
            Login
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">BUILD YOUR FUTURE</p>

          <h1>
            Create Your Perfect
            <span> Resume Today</span>
          </h1>

          <p className="description">
            Build a professional resume in minutes.
            Choose a template, add your details
            and download your resume.
          </p>

          <button className="create-btn" type="button" onClick={showResumeForm}>
            Create My Resume →
          </button>
        </div>

        <div className="hero-card">
          <h2>Professional Resume</h2>
          <p>Software Developer</p>
          <hr />
          <h3>Education</h3>
          <p>Bachelor of Computer Science</p>
          <h3>Skills</h3>
          <p>Java • React • JavaScript • HTML • CSS</p>
        </div>
      </section>

      <section className="features" id="about">
        <h2>Why Choose ResumeBuilder?</h2>

        <div className="feature-list">
          <div className="feature">
            <h3>🎨 Easy Templates</h3>
            <p>Choose from beautiful professional designs.</p>
          </div>

          <div className="feature">
            <h3>⚡ Fast Creation</h3>
            <p>Create your resume in just a few minutes.</p>
          </div>

          <div className="feature">
            <h3>📄 PDF Download</h3>
            <p>Download and share your resume easily.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
