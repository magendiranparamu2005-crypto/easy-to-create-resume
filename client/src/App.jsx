import './App.css';
import { useEffect, useState } from 'react';
import { LogOut, User } from 'lucide-react';
import { fetchUserResume, saveUserResume } from './api';
import AuthPage from './pages/AuthPage';
import ResumeForm from './pages/resume';
import ResumePreview from './pages/resumePreview';
import Templates, { TemplatesGrid } from './pages/Templates';

const CURRENT_USER_KEY = 'rb_current_user_v1';

const EMPTY_RESUME = {
  name: '',
  jobTitle: '',
  email: '',
  phone: '',
  address: '',
  education: '',
  skills: '',
  experience: '',
  summary: '',
};

function getStorageSuffix(user) {
  return user?.email ? user.email.toLowerCase() : 'guest';
}

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadStoredResume(user) {
  try {
    const raw = localStorage.getItem(`rb_resume_${getStorageSuffix(user)}`);
    if (raw) {
      return { ...EMPTY_RESUME, ...JSON.parse(raw) };
    }
  } catch {
    // Fall back to empty resume
  }
  return {
    ...EMPTY_RESUME,
    name: user?.name || '',
    email: user?.email || '',
  };
}

function loadStoredTemplate(user) {
  return localStorage.getItem(`rb_template_${getStorageSuffix(user)}`) || 'modern';
}

function App() {
  const [currentUser, setCurrentUser] = useState(loadStoredUser);
  const [page, setPage] = useState('home'); // 'home' | 'templates' | 'form' | 'preview' | 'account'
  const [authMode, setAuthMode] = useState('login');
  const [dbStatus, setDbStatus] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState(() =>
    loadStoredTemplate(loadStoredUser())
  );
  const [resumeData, setResumeData] = useState(() =>
    loadStoredResume(loadStoredUser())
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    let cancelled = false;
    async function syncInitialResume() {
      if (!currentUser?.userId) return;
      try {
        const res = await fetchUserResume(currentUser.userId);
        if (!cancelled && res?.resume) {
          const loaded = { ...EMPTY_RESUME, ...res.resume };
          setResumeData(loaded);
          if (res.resume.templateId) {
            setSelectedTemplateId(res.resume.templateId);
            localStorage.setItem(
              `rb_template_${getStorageSuffix(currentUser)}`,
              res.resume.templateId
            );
          }
          localStorage.setItem(
            `rb_resume_${getStorageSuffix(currentUser)}`,
            JSON.stringify(loaded)
          );
        }
      } catch {
        // Keep cached local data if backend is temporarily offline
      }
    }
    syncInitialResume();
    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  function handleSelectTemplate(template) {
    const nextId = typeof template === 'string' ? template : template.id;
    setSelectedTemplateId(nextId);
    localStorage.setItem(`rb_template_${getStorageSuffix(currentUser)}`, nextId);
    setPage('form');
  }

  async function handleTemplateChange(nextId) {
    setSelectedTemplateId(nextId);
    localStorage.setItem(`rb_template_${getStorageSuffix(currentUser)}`, nextId);

    if (currentUser?.userId && page === 'preview') {
      try {
        await saveUserResume({
          userId: currentUser.userId,
          templateId: nextId,
          ...resumeData,
        });
        setDbStatus('Saved to MySQL');
      } catch (err) {
        setDbStatus(`Local only (${err.message})`);
      }
    }
  }

  function showTemplatesPage() {
    setPage('templates');
  }

  function showAccountForm(mode = 'login') {
    setAuthMode(mode);
    setPage('account');
  }

  async function handleAuthSuccess(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    setCurrentUser(user);
    setDbStatus('');

    try {
      const res = await fetchUserResume(user.userId);
      if (res?.resume) {
        const loaded = { ...EMPTY_RESUME, ...res.resume };
        const tplId = res.resume.templateId || 'modern';
        setSelectedTemplateId(tplId);
        setResumeData(loaded);
        localStorage.setItem(`rb_template_${getStorageSuffix(user)}`, tplId);
        localStorage.setItem(
          `rb_resume_${getStorageSuffix(user)}`,
          JSON.stringify(loaded)
        );
      } else {
        setSelectedTemplateId(loadStoredTemplate(user));
        setResumeData(loadStoredResume(user));
      }
    } catch {
      setSelectedTemplateId(loadStoredTemplate(user));
      setResumeData(loadStoredResume(user));
    }

    setPage('home');
  }

  function handleLogout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser(null);
    setDbStatus('');
    setSelectedTemplateId(loadStoredTemplate(null));
    setResumeData(loadStoredResume(null));
    setPage('home');
  }

  function handleDraftChange(draft) {
    setResumeData(draft);
    localStorage.setItem(
      `rb_resume_${getStorageSuffix(currentUser)}`,
      JSON.stringify(draft)
    );
  }

  async function showPreview(data) {
    setResumeData(data);
    localStorage.setItem(
      `rb_resume_${getStorageSuffix(currentUser)}`,
      JSON.stringify(data)
    );

    if (currentUser?.userId) {
      setDbStatus('Saving to MySQL...');
      try {
        await saveUserResume({
          userId: currentUser.userId,
          templateId: selectedTemplateId,
          ...data,
        });
        setDbStatus('Saved to MySQL');
      } catch (err) {
        setDbStatus(`Saved locally (${err.message})`);
      }
    } else {
      setDbStatus('Guest preview (login to save in MySQL)');
    }

    setPage('preview');
  }

  if (page === 'templates') {
    return (
      <Templates
        selectedTemplateId={selectedTemplateId}
        onSelect={handleSelectTemplate}
        onBack={() => setPage('home')}
      />
    );
  }

  if (page === 'form') {
    return (
      <ResumeForm
        key={getStorageSuffix(currentUser)}
        initialData={resumeData}
        selectedTemplateId={selectedTemplateId}
        onTemplateChange={handleTemplateChange}
        onBack={(draft) => {
          if (draft) handleDraftChange(draft);
          setPage('templates');
        }}
        onSubmit={showPreview}
      />
    );
  }

  if (page === 'preview') {
    return (
      <ResumePreview
        data={resumeData}
        templateId={selectedTemplateId}
        dbStatus={dbStatus}
        onTemplateChange={handleTemplateChange}
        onBack={() => setPage('form')}
      />
    );
  }

  if (page === 'account') {
    return (
      <AuthPage
        initialMode={authMode}
        onAuthSuccess={handleAuthSuccess}
        onBack={() => setPage('home')}
      />
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>
          Resume<span>Builder</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#templates">Templates</a>
          <a href="#about">About</a>

          {currentUser ? (
            <div className="nav-user-actions">
              <span className="user-pill" title={currentUser.email}>
                <User size={15} />
                {currentUser.name}
              </span>
              <button
                className="logout-btn"
                type="button"
                onClick={handleLogout}
              >
                <LogOut size={15} />
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-auth-actions">
              <button
                className="login-btn"
                type="button"
                onClick={() => showAccountForm('login')}
              >
                Login
              </button>
              <button
                className="signup-outline-btn"
                type="button"
                onClick={() => showAccountForm('signup')}
              >
                Create Account
              </button>
            </div>
          )}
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
            Build a professional resume in minutes. Choose a resume format, add
            your details, and download your resume as a clean PDF.
          </p>

          <div className="hero-actions">
            <button
              className="create-btn"
              type="button"
              onClick={showTemplatesPage}
            >
              Create My Resume →
            </button>
            <a className="secondary-hero-link" href="#templates">
              Browse Formats ↓
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">
            {(currentUser?.name || 'R')[0].toUpperCase()}
          </div>
          <h2>{currentUser?.name || 'Professional Resume'}</h2>
          <p>{resumeData.jobTitle || 'Software Developer'}</p>
          <hr />
          <h3>Education</h3>
          <p>Bachelor of Computer Science</p>
          <h3>Skills</h3>
          <p>Java • React • JavaScript • HTML • CSS</p>
        </div>
      </section>

      <section className="home-templates" id="templates">
        <div className="home-templates-header">
          <p className="tagline">RESUME FORMATS</p>
          <h2>Choose Your Resume Format</h2>
          <p className="section-subtitle">
            Pick a format under Create My Resume to customize it with your details.
          </p>
        </div>

        <TemplatesGrid
          selectedTemplateId={selectedTemplateId}
          onSelect={handleSelectTemplate}
        />
      </section>

      <section className="features" id="about">
        <h2>Why Choose ResumeBuilder?</h2>

        <div className="feature-list">
          <div className="feature">
            <h3>🎨 Easy Templates</h3>
            <p>Choose from multiple professional resume formats.</p>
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
