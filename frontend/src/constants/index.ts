export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const FRAMEWORKS = [
  { value: 'gdpr', label: 'GDPR' },
  { value: 'ccpa', label: 'CCPA' },
  { value: 'hipaa', label: 'HIPAA' },
  { value: 'iso27001', label: 'ISO 27001' },
  { value: 'soc2', label: 'SOC 2' },
  { value: 'dpdpa', label: 'DPDPA (India)' },
  { value: 'lgpd', label: 'LGPD (Brazil)' },
  { value: 'eprivacy', label: 'ePrivacy' },
];

export const RISK_LEVELS = [
  { value: 'critical', label: 'Critical', color: '#d32f2f' },
  { value: 'high', label: 'High', color: '#f57c00' },
  { value: 'medium', label: 'Medium', color: '#fbc02d' },
  { value: 'low', label: 'Low', color: '#388e3c' },
];

export const SEVERITY_COLORS: Record<string, string> = {
  critical: '#d32f2f',
  high: '#f57c00',
  medium: '#fbc02d',
  low: '#388e3c',
};

export const ASSET_TYPES = [
  'database', 'application', 'server', 'cloud_service', 'endpoint', 'network', 'storage', 'iot_device',
];

export const CLASSIFICATION_LEVELS = [
  'public', 'internal', 'confidential', 'restricted', 'highly_restricted',
];

export const THREAT_FRAMEWORKS = [
  { value: 'stride', label: 'STRIDE' },
  { value: 'linddun', label: 'LINDDUN' },
  { value: 'mitre_panoptic', label: 'MITRE Panoptic' },
  { value: 'paf', label: 'PAF' },
  { value: 'mitre_atlas', label: 'MITRE ATLAS' },
];

export const DSAR_TYPES = [
  { value: 'access', label: 'Access Request' },
  { value: 'deletion', label: 'Deletion/Erasure' },
  { value: 'rectification', label: 'Rectification' },
  { value: 'portability', label: 'Data Portability' },
  { value: 'objection', label: 'Objection' },
  { value: 'restriction', label: 'Restriction' },
];

export const PET_TECHNIQUES = [
  { value: 'k_anonymity', label: 'K-Anonymity' },
  { value: 'l_diversity', label: 'L-Diversity' },
  { value: 'differential_privacy', label: 'Differential Privacy' },
  { value: 'synthetic_data', label: 'Synthetic Data (CTGAN)' },
  { value: 'encryption', label: 'Encryption' },
  { value: 'tokenization', label: 'Tokenization' },
];

export const AI_RISK_CATEGORIES = [
  { value: 'minimal', label: 'Minimal Risk', color: '#388e3c' },
  { value: 'limited', label: 'Limited Risk', color: '#fbc02d' },
  { value: 'high', label: 'High Risk', color: '#f57c00' },
  { value: 'unacceptable', label: 'Unacceptable Risk', color: '#d32f2f' },
];

export const JURISDICTIONS = [
  { value: 'EU', label: 'European Union' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'BR', label: 'Brazil' },
  { value: 'IN', label: 'India' },
  { value: 'AU', label: 'Australia' },
  { value: 'JP', label: 'Japan' },
  { value: 'KR', label: 'South Korea' },
  { value: 'SG', label: 'Singapore' },
  { value: 'ZA', label: 'South Africa' },
];

export const MODULE_NAV = [
  { group: 'Overview', items: [{ path: '/', label: 'Dashboard', icon: 'Dashboard' }] },
  { group: 'Discovery & Mapping', items: [
    { path: '/assets', label: 'Assets', icon: 'Storage' },
    { path: '/classifications', label: 'Data Classification', icon: 'Category' },
    { path: '/dfd', label: 'Data Flow Diagrams', icon: 'AccountTree' },
    { path: '/ropa', label: 'ROPA', icon: 'Description' },
  ]},
  { group: 'Risk & Analysis', items: [
    { path: '/threats', label: 'Threat Models', icon: 'BugReport' },
    { path: '/risks', label: 'Risk Assessment', icon: 'Warning' },
    { path: '/risk-quantification', label: 'Risk Quantification', icon: 'Analytics' },
    { path: '/attack-paths', label: 'Attack Paths', icon: 'Route' },
    { path: '/dpia', label: 'DPIA', icon: 'Assessment' },
  ]},
  { group: 'AI & Privacy', items: [
    { path: '/ai-governance', label: 'AI Governance', icon: 'SmartToy' },
    { path: '/pets', label: 'PETs', icon: 'Shield' },
  ]},
  { group: 'Governance', items: [
    { path: '/policies', label: 'Policies', icon: 'Policy' },
    { path: '/compliance', label: 'Compliance', icon: 'VerifiedUser' },
    { path: '/regional-compliance', label: 'Regional', icon: 'Public' },
  ]},
  { group: 'Risk & Consent', items: [
    { path: '/vendors', label: 'Vendors', icon: 'Business' },
    { path: '/dsars', label: 'DSARs', icon: 'Person' },
    { path: '/cookie-consent', label: 'Cookie Consent', icon: 'Cookie' },
  ]},
  { group: 'Operations', items: [
    { path: '/monitoring', label: 'Monitoring', icon: 'MonitorHeart' },
    { path: '/remediation', label: 'Remediation', icon: 'Build' },
    { path: '/reporting', label: 'Reports', icon: 'BarChart' },
    { path: '/insider-risk', label: 'Insider Risk', icon: 'Security' },
  ]},
  { group: 'Admin', items: [
    { path: '/users', label: 'Users', icon: 'People' },
    { path: '/settings', label: 'Settings', icon: 'Settings' },
  ]},
];
