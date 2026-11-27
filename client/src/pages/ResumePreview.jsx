import {
  Briefcase,
  Code2,
  Database,
  Download,
  GraduationCap,
  LayoutTemplate,
  Mail,
  MapPin,
  Phone,
  UserCheck,
} from 'lucide-react';
import { RESUME_TEMPLATES, getTemplateById } from '../data/templates';

function parseSkills(skillsText) {
  if (!skillsText) return [];
  return skillsText
    .split(/[\n,•]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function ResumePreview({
  data,
  templateId = 'modern',
  dbStatus = '',
  onTemplateChange,
  onBack,
}) {
  const activeTemplate = getTemplateById(templateId);
  const skillList = parseSkills(data.skills);
  const roleLabel = data.jobTitle?.trim() || 'Professional Resume';

  return (
    <div className="preview-page">
      <div className="preview-actions no-print">
        <button type="button" onClick={onBack} className="back-btn">
          ← Edit Resume
        </button>

        <div className="preview-controls">
          {dbStatus && (
            <span className="db-status-pill" role="status">
              <Database size={14} />
              {dbStatus}
            </span>
          )}

          <div className="selected-format-pill">
            <LayoutTemplate size={16} />
            <span>Format:</span>
            <select
              aria-label="Switch resume format"
              value={activeTemplate.id}
              onChange={(e) => onTemplateChange?.(e.target.value)}
            >
              {RESUME_TEMPLATES.map((tpl) => (
                <option key={tpl.id} value={tpl.id}>
                  {tpl.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="create-btn download-btn"
            onClick={() => window.print()}
          >
            <Download size={17} />
            Download PDF
          </button>
        </div>
      </div>

      <div
        className={`resume-paper format-${activeTemplate.id}`}
        style={{ '--template-color': activeTemplate.color }}
      >
        {activeTemplate.id === 'creative' ? (
          <div className="creative-layout">
            <aside className="creative-sidebar">
              <div className="creative-name-block">
                <h1>{data.name || 'Your Name'}</h1>
                <p className="creative-role">{roleLabel}</p>
              </div>

              <div className="creative-side-section">
                <h2>Contact</h2>
                <div className="creative-contact-list">
                  {data.email && (
                    <span>
                      <Mail size={14} /> {data.email}
                    </span>
                  )}
                  {data.phone && (
                    <span>
                      <Phone size={14} /> {data.phone}
                    </span>
                  )}
                  {data.address && (
                    <span>
                      <MapPin size={14} /> {data.address}
                    </span>
                  )}
                </div>
              </div>

              <div className="creative-side-section">
                <h2>Technical Skills</h2>
                {skillList.length > 0 ? (
                  <ul className="creative-skills-list">
                    {skillList.map((skill, idx) => (
                      <li key={`${skill}-${idx}`}>{skill}</li>
                    ))}
                  </ul>
                ) : (
                  <p>Your skills will appear here.</p>
                )}
              </div>
            </aside>

            <div className="creative-main">
              <section className="resume-section">
                <h2>
                  <UserCheck size={19} /> Professional Summary
                </h2>
                <p>{data.summary || 'Your professional summary will appear here.'}</p>
              </section>

              <section className="resume-section">
                <h2>
                  <GraduationCap size={19} /> Education
                </h2>
                <p>{data.education || 'Your education details will appear here.'}</p>
              </section>

              <section className="resume-section">
                <h2>
                  <Briefcase size={19} /> Work Experience
                </h2>
                <p>{data.experience || 'Your experience will appear here.'}</p>
              </section>
            </div>
          </div>
        ) : (
          <>
            <header className="resume-header">
              <h1>{data.name || 'Your Name'}</h1>
              <p className="resume-role">{roleLabel}</p>

              {(data.email || data.phone || data.address) && (
                <div className="contact-info">
                  {data.email && (
                    <span>
                      <Mail size={15} /> {data.email}
                    </span>
                  )}
                  {data.phone && (
                    <span>
                      <Phone size={15} /> {data.phone}
                    </span>
                  )}
                  {data.address && (
                    <span>
                      <MapPin size={15} /> {data.address}
                    </span>
                  )}
                </div>
              )}
            </header>

            <section className="resume-section">
              <h2>Professional Summary</h2>
              <p>{data.summary || 'Your professional summary will appear here.'}</p>
            </section>

            <section className="resume-section">
              <h2>
                <GraduationCap size={20} /> Education
              </h2>
              <p>{data.education || 'Your education details will appear here.'}</p>
            </section>

            <section className="resume-section">
              <h2>
                <Code2 size={20} /> Technical Skills
              </h2>
              {activeTemplate.id === 'modern' && skillList.length > 0 ? (
                <div className="skill-chips">
                  {skillList.map((skill, idx) => (
                    <span className="skill-chip" key={`${skill}-${idx}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p>{data.skills || 'Your skills will appear here.'}</p>
              )}
            </section>

            <section className="resume-section">
              <h2>
                <Briefcase size={20} /> Work Experience
              </h2>
              <p>{data.experience || 'Your experience will appear here.'}</p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default ResumePreview;
