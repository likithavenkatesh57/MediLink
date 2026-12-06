// Service registry: everything this app actually loads in production.
const { fetchPatientMedications } = require('./ehr/fetchPatientMedications');
const { importMedicareClaims } = require('./medicare/importClaims');
const { fetchDailySteps } = require('./wellness/fetchDailySteps');
const { sendPortalCode } = require('./portal/sendPortalCode');
const { approvedAiUses } = require('./policy/aiUsagePolicy');

module.exports = {
  fetchPatientMedications,
  importMedicareClaims,
  fetchDailySteps,
  sendPortalCode,
  approvedAiUses,
};
