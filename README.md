# POPM — Privacy Risk and Posture Management v2.1

Enterprise-grade Privacy Risk and Posture Management platform with 23 modules across 5 tiers.

## 🏗️ Architecture

- **Backend**: NestJS + TypeScript + TypeORM + PostgreSQL
- **Frontend**: React 18 + Vite + MUI + Redux Toolkit
- **Infrastructure**: Docker Compose (PostgreSQL, Redis, Elasticsearch)

## 📦 23 Modules

| Tier | Modules |
|------|---------|
| T1: Foundation | H (Users/Auth), G (APIs) |
| T2: Discovery | A (Assets), J (Classification), M (DFD), N (ROPA) |
| T3: Analysis | I (Threats), B (Risks), K (Risk Quant), P (Attack Paths), Q (DPIA) |
| T3.5: AI & PETs | R (AI Governance), S (PETs) |
| T4: Governance | C (Policies), L (Compliance), O (Regional) |
| T4.5: Risk & Consent | T (Vendors), U (DSARs), W (Cookie Consent) |
| T5: Operations | D (Monitoring), E (Remediation), F (Reporting) |
| T5.5: Threat Detection | V (Insider Risk) |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+, Docker & Docker Compose

### With Docker Compose
```bash
cp backend/.env.example backend/.env
docker-compose up -d
```

### Development Mode
```bash
# Backend
cd backend && npm install && npm run start:dev

# Frontend (separate terminal)
cd frontend && npm install && npm run dev
```

### Access
- Frontend: http://localhost:5173 (dev) / http://localhost (Docker)
- Backend API: http://localhost:3000
- Swagger Docs: http://localhost:3000/api/docs

## 🔐 Compliance Frameworks
GDPR, CCPA, HIPAA, ISO 27001, SOC 2, DPDPA (India), LGPD (Brazil), ePrivacy

## 📊 Key Stats
- 600+ REST API endpoints
- 80+ database tables
- 50+ PII detection patterns
- 200+ threat library
- 10K+ alerts/day capacity
- 10K+ asset capacity
- 11 jurisdictions supported
