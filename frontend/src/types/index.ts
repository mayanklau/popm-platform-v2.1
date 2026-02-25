// ===== Common Types =====
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

// ===== Auth Types =====
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  permissions: string[];
  organizationId: string;
  mfaEnabled: boolean;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  mfaCode?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// ===== Asset Types =====
export interface Asset {
  id: string;
  name: string;
  type: 'database' | 'application' | 'server' | 'cloud_service' | 'endpoint' | 'network' | 'storage' | 'iot_device';
  environment: 'production' | 'staging' | 'development' | 'testing';
  classification: 'public' | 'internal' | 'confidential' | 'restricted';
  owner: string;
  department: string;
  riskScore: number;
  dataTypes: string[];
  complianceFrameworks: string[];
  lastScanned?: string;
  status: 'active' | 'inactive' | 'decommissioned';
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

// ===== Classification Types =====
export interface DataClassification {
  id: string;
  assetId: string;
  assetName: string;
  fieldName: string;
  dataType: string;
  sensitivityLevel: 'public' | 'internal' | 'confidential' | 'restricted' | 'highly_restricted';
  piiCategory?: string;
  confidence: number;
  classifiedBy: 'ml' | 'manual' | 'rule';
  regulatoryFrameworks: string[];
  createdAt: string;
}

// ===== Risk Types =====
export interface RiskAssessment {
  id: string;
  name: string;
  assetId?: string;
  assetName?: string;
  category: string;
  likelihood: number;
  impact: number;
  riskScore: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  status: 'identified' | 'assessed' | 'mitigating' | 'accepted' | 'closed';
  owner: string;
  mitigationPlan?: string;
  dueDate?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

// ===== Threat Types =====
export interface ThreatModel {
  id: string;
  name: string;
  framework: 'stride' | 'linddun' | 'mitre_panoptic' | 'paf' | 'mitre_atlas';
  assetId?: string;
  threats: ThreatItem[];
  status: 'draft' | 'in_review' | 'approved' | 'archived';
  riskScore: number;
  createdBy: string;
  organizationId: string;
  createdAt: string;
}

export interface ThreatItem {
  id: string;
  name: string;
  category: string;
  description: string;
  likelihood: number;
  impact: number;
  riskScore: number;
  mitigations: string[];
}

// ===== Compliance Types =====
export interface ComplianceRule {
  id: string;
  framework: string;
  ruleId: string;
  title: string;
  description: string;
  status: 'compliant' | 'non_compliant' | 'partial' | 'not_assessed';
  evidence?: string;
  lastChecked?: string;
  organizationId: string;
}

// ===== Policy Types =====
export interface Policy {
  id: string;
  title: string;
  description: string;
  framework: string;
  version: string;
  status: 'draft' | 'review' | 'approved' | 'published' | 'retired';
  owner: string;
  approvedBy?: string;
  effectiveDate?: string;
  reviewDate?: string;
  organizationId: string;
  createdAt: string;
}

// ===== DFD Types =====
export interface DataFlowDiagram {
  id: string;
  name: string;
  description: string;
  version: number;
  nodes: any[];
  edges: any[];
  trustBoundaries: any[];
  status: 'draft' | 'review' | 'approved';
  organizationId: string;
  createdAt: string;
}

// ===== ROPA Types =====
export interface RopaRecord {
  id: string;
  processingActivity: string;
  purpose: string;
  legalBasis: string;
  dataCategories: string[];
  dataSubjects: string[];
  recipients: string[];
  retentionPeriod: string;
  transferMechanism?: string;
  safeguards: string[];
  status: 'active' | 'under_review' | 'archived';
  organizationId: string;
  createdAt: string;
}

// ===== DPIA Types =====
export interface Dpia {
  id: string;
  name: string;
  processingActivity: string;
  necessity: string;
  proportionality: string;
  risksIdentified: string[];
  mitigationMeasures: string[];
  status: 'draft' | 'in_progress' | 'review' | 'approved' | 'requires_consultation';
  dpoOpinion?: string;
  organizationId: string;
  createdAt: string;
}

// ===== Vendor Types =====
export interface Vendor {
  id: string;
  name: string;
  category: string;
  riskScore: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  dpaStatus: 'signed' | 'pending' | 'expired' | 'not_required';
  complianceCertifications: string[];
  dataProcessed: string[];
  lastAssessment?: string;
  status: 'active' | 'under_review' | 'suspended' | 'terminated';
  organizationId: string;
  createdAt: string;
}

// ===== DSAR Types =====
export interface Dsar {
  id: string;
  requestType: 'access' | 'deletion' | 'rectification' | 'portability' | 'objection' | 'restriction';
  subjectName: string;
  subjectEmail: string;
  status: 'received' | 'verified' | 'processing' | 'completed' | 'rejected';
  jurisdiction: string;
  deadline: string;
  isOverdue: boolean;
  assignedTo?: string;
  organizationId: string;
  createdAt: string;
}

// ===== Monitoring Types =====
export interface PrivacyAlert {
  id: string;
  type: 'privacy_violation' | 'compliance_breach' | 'data_leak' | 'policy_violation' | 'anomaly';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  source: string;
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  assignedTo?: string;
  organizationId: string;
  createdAt: string;
}

// ===== Remediation Types =====
export interface RemediationTask {
  id: string;
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in_progress' | 'review' | 'completed' | 'overdue';
  assignedTo: string;
  dueDate: string;
  relatedAlertId?: string;
  slaHours: number;
  organizationId: string;
  createdAt: string;
}

// ===== AI Governance Types =====
export interface AiModel {
  id: string;
  name: string;
  type: string;
  purpose: string;
  riskCategory: 'minimal' | 'limited' | 'high' | 'unacceptable';
  biasScore?: number;
  fairnessMetrics?: Record<string, number>;
  transparencyScore?: number;
  status: 'registered' | 'assessed' | 'approved' | 'deployed' | 'retired';
  organizationId: string;
  createdAt: string;
}

// ===== PETs Types =====
export interface PetOperation {
  id: string;
  technique: 'k_anonymity' | 'l_diversity' | 'differential_privacy' | 'synthetic_data' | 'encryption' | 'tokenization';
  datasetName: string;
  privacyScore: number;
  utilityScore: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  parameters: Record<string, any>;
  organizationId: string;
  createdAt: string;
}

// ===== Insider Risk Types =====
export interface InsiderRiskAlert {
  id: string;
  userId: string;
  userName: string;
  detectionType: 'anomalous_access' | 'data_exfiltration' | 'policy_violation' | 'privilege_escalation';
  riskScore: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  indicators: string[];
  status: 'open' | 'investigating' | 'confirmed' | 'false_positive' | 'resolved';
  organizationId: string;
  createdAt: string;
}

// ===== Risk Quantification Types =====
export interface RiskQuantification {
  id: string;
  riskAssessmentId: string;
  method: 'monte_carlo' | 'bayesian' | 'fair';
  expectedLoss: number;
  var95: number;
  var99: number;
  iterations: number;
  distribution: number[];
  organizationId: string;
  createdAt: string;
}

// ===== Attack Path Types =====
export interface AttackPath {
  id: string;
  name: string;
  sourceAssetId: string;
  targetAssetId: string;
  steps: AttackStep[];
  aggregateRisk: number;
  status: 'identified' | 'analyzed' | 'mitigated';
  organizationId: string;
  createdAt: string;
}

export interface AttackStep {
  id: string;
  assetId: string;
  assetName: string;
  vulnerability: string;
  exploitability: number;
  order: number;
}

// ===== Cookie Consent Types =====
export interface ConsentRecord {
  id: string;
  userId: string;
  domain: string;
  categories: string[];
  consentGiven: boolean;
  jurisdiction: string;
  ipAddress?: string;
  createdAt: string;
}

// ===== Regional Compliance Types =====
export interface RegionalRequirement {
  id: string;
  jurisdiction: string;
  framework: string;
  requirement: string;
  description: string;
  status: 'compliant' | 'non_compliant' | 'partial' | 'not_applicable';
  organizationId: string;
}

// ===== Dashboard Types =====
export interface DashboardStats {
  totalAssets: number;
  totalRisks: number;
  criticalRisks: number;
  complianceScore: number;
  openAlerts: number;
  pendingDsars: number;
  activeVendors: number;
  privacyScore: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
  }[];
}
