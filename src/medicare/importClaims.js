// Service: Medicare claims history in the portal
// Owning team: Clinical Integrations
const axios = require('axios');

const BLUE_BUTTON = process.env.BLUE_BUTTON_URL || 'https://api.bluebutton.cms.gov';

async function importMedicareClaims(beneficiaryToken, patientId) {
  const res = await axios.get(`${BLUE_BUTTON}/v2/fhir/ExplanationOfBenefit`, {
    params: { patient: patientId, _count: 50 },
    headers: { Authorization: `Bearer ${beneficiaryToken}` },
  });
  return (res.data.entry || []).map((e) => ({ id: e.resource.id, type: e.resource.type && e.resource.type.text, billed: e.resource.total && e.resource.total[0] && e.resource.total[0].amount && e.resource.total[0].amount.value }));
}

module.exports = { importMedicareClaims };
