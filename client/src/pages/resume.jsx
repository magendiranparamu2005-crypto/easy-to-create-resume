import { useState } from 'react';
import { ArrowLeft, LayoutTemplate, User } from 'lucide-react';
import { RESUME_TEMPLATES, getTemplateById } from '../data/templates';
import '../App.css';

function ResumeForm({
  onBack,
  onSubmit,
  initialData,
  selectedTemplateId = 'modern',
  onTemplateChange,
}) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    jobTitle: initialData?.jobTitle || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    address: initialData?.address || '',
    education: initialData?.education || '',
    skills: initialData?.skills || '',
    experience: initialData?.experience || '',
    summary: initialData?.summary || '',
  });

  const activeTemplate = getTemplateById(selectedTemplateId);

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(formData);
  }

  return (
    <div className="resume-form-page">
      <div className="form-header">
        <div className="form-top-bar">
          <button type="button" onClick={() => onBack?.(formData)} className="back-btn">
            <ArrowLeft size={18} />
            Back to Formats
          </button>

          <div className="selected-format-pill">
            <LayoutTemplate size={16} />
            <span>Format:</span>
            <select
              aria-label="Resume format"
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
        </div>

        <h1>Create Your Resume</h1>
        <p>Enter your details below to generate your {activeTemplate.name} resume.</p>
      </div>

      <form className="resume-form" onSubmit={handleSubmit}>
        <h2>
          <User size={21} />
          Personal Information
        </h2>

        <div className="form-field">
          <label htmlFor="res-name">Full Name</label>
          <input
            id="res-name"
            type="text"
            name="name"
            maxLength={100}
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-title">Target Job Title</label>
          <input
            id="res-title"
            type="text"
            name="jobTitle"
            maxLength={100}
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="e.g. Software Developer"
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-email">Email Address</label>
          <input
            id="res-email"
            type="email"
            name="email"
            maxLength={150}
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-phone">Phone Number</label>
          <input
            id="res-phone"
            type="tel"
            name="phone"
            maxLength={20}
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="form-field full-span">
          <label htmlFor="res-address">Location / Address</label>
          <input
            id="res-address"
            type="text"
            name="address"
            maxLength={255}
            value={formData.address}
            onChange={handleChange}
            placeholder="City, State or Country"
          />
        </div>

        <h2>Professional Summary</h2>
        <textarea
          aria-label="Professional Summary"
          name="summary"
          value={formData.summary}
          onChange={handleChange}
          placeholder="Write a brief overview of your experience, strengths, and career goals"
        />

        <h2>Education</h2>
        <textarea
          aria-label="Education"
          name="education"
          value={formData.education}
          onChange={handleChange}
          placeholder="e.g. B.E. in Computer Science — Annai Teresa College of Engineering (2022 - 2026)"
        />

        <h2>Technical Skills</h2>
        <textarea
          aria-label="Technical Skills"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="Comma-separated skills, e.g. Java, React, JavaScript, HTML, CSS, SQL"
        />

        <h2>Work Experience &amp; Projects</h2>
        <textarea
          aria-label="Work Experience and Projects"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          placeholder="Describe your work experience, internships, or key projects"
        />

        <button type="submit" className="create-btn">
          Preview &amp; Download Resume →
        </button>
      </form>
    </div>
  );
}

export default ResumeForm;
