// Service: Staff account sync from Entra ID
// Owning team: IT Identity
const axios = require('axios');

async function syncStaffAccounts(tenantId, accessToken) {
  const res = await axios.get(`https://graph.windows.net/${tenantId}/users`, {
    params: { 'api-version': '1.6', $top: 999 },
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data.value.map((u) => ({ id: u.objectId, email: u.mail || u.userPrincipalName, enabled: u.accountEnabled }));
}

module.exports = { syncStaffAccounts };
