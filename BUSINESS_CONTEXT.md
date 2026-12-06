# MediLink Clinics (Healthcare)

Hypothetical customer environment for VendriftAI business-context testing (round 3). Not a real company. No real customer or patient data.

**Business model:** 40 outpatient clinics on Oracle Health; patient portal with records, Medicare claims, wellness steps and 2FA. Test data only.

**Scale:** Regional: about 250,000 active patients

**Systems:** EHR via FHIR, Medicare claims via Blue Button, wellness program via Google Fit, portal 2FA, staff directory sync

**Critical workflows:** Medication list; Medicare claims history; wellness steps; portal login; staff accounts

**Dependency on external APIs:** Medication lists are safety-relevant; Medicare data supports care coordination

## Services in this repo

| Service | File | Environment | Owner |
|---|---|---|---|
| Portal medication list from the EHR | `src/ehr/fetchPatientMedications.js` | production | Clinical Integrations |
| Medicare claims history in the portal | `src/medicare/importClaims.js` | production | Clinical Integrations |
| Wellness program step counts | `src/wellness/fetchDailySteps.js` | production | Patient Engagement |
| Patient portal login codes | `src/portal/sendPortalCode.js` | production | Patient Engagement |
| Staff account sync from Entra ID | `tools/staff/syncStaffAccounts.js` | internal | IT Identity |
| AI usage policy (no AI on patient data) | `src/policy/aiUsagePolicy.js` | production | Security & Compliance |

Expected answers live in the test workbook, not in this repo.
