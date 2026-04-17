// Signature template definitions
export interface SignatureField {
  name: string;
  label: string;
  placeholder: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'color';
  required?: boolean;
  pro?: boolean;
}

export interface SignatureTemplate {
  id: string;
  name: string;
  category: 'professional' | 'creative' | 'minimal' | 'bold';
  pro?: boolean;
  preview: string; // emoji preview for template selector
}

export const SIGNATURE_FIELDS: SignatureField[] = [
  { name: 'fullName', label: 'Full Name', placeholder: 'John Smith', type: 'text', required: true },
  { name: 'jobTitle', label: 'Job Title', placeholder: 'Senior Product Designer', type: 'text' },
  { name: 'company', label: 'Company', placeholder: 'Acme Inc.', type: 'text' },
  { name: 'department', label: 'Department', placeholder: 'Design Team', type: 'text', pro: true },
  { name: 'email', label: 'Email', placeholder: 'john@acme.com', type: 'email' },
  { name: 'phone', label: 'Phone', placeholder: '+1 (555) 123-4567', type: 'tel' },
  { name: 'website', label: 'Website', placeholder: 'https://acme.com', type: 'url' },
  { name: 'address', label: 'Address', placeholder: '123 Main St, New York, NY', type: 'text', pro: true },
  { name: 'bio', label: 'Short Bio', placeholder: 'Passionate about design and innovation', type: 'textarea', pro: true },
];

export const SOCIAL_PLATFORMS = [
  { name: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username', icon: 'in' },
  { name: 'twitter', label: 'Twitter/X', placeholder: 'https://x.com/username', icon: '𝕏' },
  { name: 'github', label: 'GitHub', placeholder: 'https://github.com/username', icon: 'GH' },
  { name: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/username', icon: 'IG' },
  { name: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/username', icon: 'FB' },
  { name: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@channel', icon: 'YT' },
  { name: 'dribbble', label: 'Dribbble', placeholder: 'https://dribbble.com/username', icon: 'DR' },
  { name: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@username', icon: 'TT' },
];

export const TEMPLATES: SignatureTemplate[] = [
  { id: 'classic', name: 'Classic', category: 'professional', preview: '👔' },
  { id: 'modern', name: 'Modern', category: 'professional', preview: '✨' },
  { id: 'minimal', name: 'Minimal', category: 'minimal', preview: '◻️' },
  { id: 'compact', name: 'Compact', category: 'minimal', preview: '📋' },
  { id: 'creative', name: 'Creative', category: 'creative', preview: '🎨', pro: true },
  { id: 'bold', name: 'Bold', category: 'bold', preview: '🔥', pro: true },
  { id: 'elegant', name: 'Elegant', category: 'professional', preview: '💎', pro: true },
  { id: 'startup', name: 'Startup', category: 'creative', preview: '🚀', pro: true },
];

export interface SignatureData {
  fullName: string;
  jobTitle: string;
  company: string;
  department: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  bio: string;
  photoUrl: string;
  socialLinks: Record<string, string>;
  // Style
  primaryColor: string;
  fontSize: number;
  fontFamily: string;
  templateId: string;
}

export const DEFAULT_DATA: SignatureData = {
  fullName: 'Sarah Chen',
  jobTitle: 'Senior Product Designer',
  company: 'Nexus Digital',
  department: 'Design & Innovation',
  email: 'sarah@nexusdigital.io',
  phone: '+1 (415) 555-0192',
  website: 'https://nexusdigital.io',
  address: 'San Francisco, CA',
  bio: 'Building products people love',
  photoUrl: '',
  socialLinks: {
    linkedin: 'https://linkedin.com/in/sarahchen',
    twitter: 'https://x.com/sarahchen',
  },
  primaryColor: '#6366f1',
  fontSize: 13,
  fontFamily: 'Arial, Helvetica, sans-serif',
  templateId: 'classic',
};

export const FONT_OPTIONS = [
  { value: 'Arial, Helvetica, sans-serif', label: 'Arial' },
  { value: "'Helvetica Neue', Helvetica, Arial, sans-serif", label: 'Helvetica' },
  { value: 'Georgia, serif', label: 'Georgia' },
  { value: "'Times New Roman', Times, serif", label: 'Times New Roman' },
  { value: 'Verdana, Geneva, sans-serif', label: 'Verdana' },
  { value: "'Trebuchet MS', sans-serif", label: 'Trebuchet MS' },
  { value: "'Courier New', monospace", label: 'Courier New' },
];
