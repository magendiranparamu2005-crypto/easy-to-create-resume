
import { useState } from 'react';
import { ArrowLeft, User } from 'lucide-react';
import '../App.css';

function ResumeForm({ onBack, onSubmit, initialData }) {

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    address: initialData?.address || '',
    education: initialData?.education || '',
    skills: initialData?.skills || '',
    experience: initialData?.experience || '',
    summary: initialData?.summary || ''
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(formData);
  }

  return (
    <div className="resume-form-page">

      <div className="form-header">

        <button
          type="button"
          onClick={onBack}
          className="back-btn"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <h1>Create Your Resume</h1>
        <p>Enter your details to build your professional resume.</p>

      </div>

      <form className="resume-form" onSubmit={handleSubmit}>

        <h2>
          <User size={21} />
          Personal Information
        </h2>

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter your address"
        />

        <h2>Education</h2>
        <textarea
          name="education"
          value={formData.education}
          onChange={handleChange}
          placeholder="Enter your education details"
        />

        <h2>Technical Skills</h2>
        <textarea
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="Java, React, HTML, CSS..."
        />

        <h2>Work Experience</h2>
        <textarea
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          placeholder="Describe your experience"
        />

        <h2>Professional Summary</h2>
        <textarea
          name="summary"
          value={formData.summary}
          onChange={handleChange}
          placeholder="Write your professional summary"
        />

        <button type="submit" className="create-btn">
          Save Resume
        </button>

      </form>

    </div>
  );
}

export default ResumeForm;
