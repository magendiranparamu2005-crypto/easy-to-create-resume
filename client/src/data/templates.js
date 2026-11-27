export const RESUME_TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern Professional',
    badge: 'Most Popular',
    description: 'Clean purple accent header with skill chips and crisp hierarchy.',
    color: '#6754e8',
    accentBg: '#f3f1ff',
  },
  {
    id: 'classic',
    name: 'Classic Formal',
    badge: 'ATS Friendly',
    description: 'Traditional centered serif layout ideal for corporate and academic roles.',
    color: '#1e293b',
    accentBg: '#f1f5f9',
  },
  {
    id: 'creative',
    name: 'Creative Two-Column',
    badge: 'Sidebar Layout',
    description: 'Two-column design with a teal sidebar highlighting contact and skills.',
    color: '#0f766e',
    accentBg: '#ecfdf5',
  },
  {
    id: 'minimal',
    name: 'Executive Minimal',
    badge: 'Leadership',
    description: 'Bold dark banner header with clean structured sections.',
    color: '#111827',
    accentBg: '#f3f4f6',
  },
];

export function getTemplateById(id) {
  return RESUME_TEMPLATES.find((t) => t.id === id) || RESUME_TEMPLATES[0];
}
