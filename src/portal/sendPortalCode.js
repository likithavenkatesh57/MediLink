// Service: Patient portal login codes
// Owning team: Patient Engagement
const axios = require('axios');

const AUTHY = 'https://api.authy.com/protected/json';

async function sendPortalCode(authyId, token) {
  const headers = { 'X-Authy-API-Key': process.env.AUTHY_API_KEY || 'authy-placeholder' };
  if (!token) {
    const sent = await axios.post(`${AUTHY}/sms/${authyId}`, null, { headers, params: { force: true } });
    return { sent: sent.data.success === true };
  }
  const checked = await axios.get(`${AUTHY}/verify/${token}/${authyId}`, { headers });
  return { verified: checked.data.success === 'true' || checked.data.success === true };
}

module.exports = { sendPortalCode };
