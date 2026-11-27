
import { Mail, Phone, MapPin, GraduationCap, Code2, Briefcase } from 'lucide-react';

function ResumePreview({ data, onBack }) {

  return (
    <div className="preview-page">

      <div className="preview-actions">
        <button onClick={onBack} className="back-btn">
          ← Edit Resume
        </button>

        <button
          className="create-btn"
          onClick={() => window.print()}
        >
          Download Resume
        </button>
      </div>

      <div className="resume-paper">

        <header className="resume-header">
          <h1>{data.name || 'Your Name'}</h1>
          <p>Professional Resume</p>

          <div className="contact-info">
            <span><Mail size={15} /> {data.email}</span>
            <span><Phone size={15} /> {data.phone}</span>
            <span><MapPin size={15} /> {data.address}</span>
          </div>
        </header>

        <section className="resume-section">
          <h2>Professional Summary</h2>
          <p>{data.summary || 'Your professional summary will appear here.'}</p>
        </section>

        <section className="resume-section">
          <h2><GraduationCap size={20} /> Education</h2>
          <p>{data.education || 'Your education details will appear here.'}</p>
        </section>

        <section className="resume-section">
          <h2><Code2 size={20} /> Technical Skills</h2>
          <p>{data.skills || 'Your skills will appear here.'}</p>
        </section>

        <section className="resume-section">
          <h2><Briefcase size={20} /> Work Experience</h2>
          <p>{data.experience || 'Your experience will appear here.'}</p>
        </section>

      </div>
    </div>
  );
}

export default ResumePreview;
