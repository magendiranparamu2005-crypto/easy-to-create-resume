import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import '../App.css';

function TemplateCardPreview({ template }) {
  if (template.id === 'creative') {
    return (
      <div className="mini-resume mini-creative">
        <div className="mini-sidebar" style={{ backgroundColor: template.color }}>
          <div className="mini-avatar"></div>
          <div className="mini-side-line"></div>
          <div className="mini-side-line short"></div>
          <div className="mini-side-gap"></div>
          <div className="mini-side-line"></div>
          <div className="mini-side-line short"></div>
        </div>
        <div className="mini-main">
          <div className="mini-name" style={{ backgroundColor: template.color }}></div>
          <div className="mini-line short"></div>
          <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
          <div className="mini-line"></div>
          <div className="mini-line"></div>
          <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
          <div className="mini-line"></div>
          <div className="mini-line short"></div>
        </div>
      </div>
    );
  }

  if (template.id === 'classic') {
    return (
      <div className="mini-resume mini-classic">
        <div className="mini-classic-header">
          <div className="mini-name centered"></div>
          <div className="mini-line centered short"></div>
        </div>
        <div className="mini-hr"></div>
        <div className="mini-section-bar dark"></div>
        <div className="mini-line"></div>
        <div className="mini-line"></div>
        <div className="mini-hr"></div>
        <div className="mini-section-bar dark"></div>
        <div className="mini-line"></div>
        <div className="mini-line short"></div>
      </div>
    );
  }

  if (template.id === 'minimal') {
    return (
      <div className="mini-resume mini-minimal">
        <div className="mini-banner" style={{ backgroundColor: template.color }}>
          <div className="mini-banner-name"></div>
          <div className="mini-banner-sub"></div>
        </div>
        <div className="mini-minimal-body">
          <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
          <div className="mini-line"></div>
          <div className="mini-line short"></div>
          <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
          <div className="mini-line"></div>
          <div className="mini-line"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="mini-resume mini-modern">
      <div className="mini-modern-header" style={{ borderBottomColor: template.color }}>
        <div className="mini-name" style={{ backgroundColor: template.color }}></div>
        <div className="mini-line short"></div>
      </div>
      <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
      <div className="mini-line"></div>
      <div className="mini-line short"></div>
      <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
      <div className="mini-chips">
        <span style={{ backgroundColor: template.accentBg, borderColor: template.color }}></span>
        <span style={{ backgroundColor: template.accentBg, borderColor: template.color }}></span>
        <span style={{ backgroundColor: template.accentBg, borderColor: template.color }}></span>
      </div>
      <div className="mini-section-bar" style={{ backgroundColor: template.color }}></div>
      <div className="mini-line"></div>
    </div>
  );
}

export function TemplatesGrid({ selectedTemplateId, onSelect }) {
  return (
    <div className="templates-grid">
      {RESUME_TEMPLATES.map((template) => {
        const isSelected = selectedTemplateId === template.id;
        return (
          <div
            className={`template-card ${isSelected ? 'selected' : ''}`}
            key={template.id}
          >
            <div className="template-badge-row">
              <span
                className="template-badge"
                style={{ backgroundColor: template.accentBg, color: template.color }}
              >
                {template.badge}
              </span>
              {isSelected && (
                <span className="template-selected-tag">
                  <Check size={14} /> Selected
                </span>
              )}
            </div>

            <div
              className="template-design"
              style={{ '--template-color': template.color }}
            >
              <TemplateCardPreview template={template} />
            </div>

            <h3>{template.name}</h3>
            <p>{template.description}</p>

            <button
              type="button"
              className="select-template-btn"
              style={{ backgroundColor: template.color }}
              onClick={() => onSelect(template)}
            >
              Use This Format <ArrowRight size={17} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function Templates({ selectedTemplateId, onSelect, onBack }) {
  return (
    <div className="templates-page">
      <div className="templates-container">
        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="templates-heading">
          <p className="tagline">STEP 1 OF 2</p>
          <h1>Choose Your Resume Format</h1>
          <p>Select a professional resume format below to enter your details and generate your PDF.</p>
        </div>

        <TemplatesGrid
          selectedTemplateId={selectedTemplateId}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
}

export default Templates;
