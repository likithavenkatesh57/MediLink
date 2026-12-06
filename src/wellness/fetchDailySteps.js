// Service: Wellness program step counts
// Owning team: Patient Engagement
const axios = require('axios');

async function fetchDailySteps(accessToken, startMillis, endMillis) {
  const res = await axios.post('https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate', {
    aggregateBy: [{ dataTypeName: 'com.google.step_count.delta' }],
    bucketByTime: { durationMillis: 86400000 },
    startTimeMillis: startMillis, endTimeMillis: endMillis,
  }, { headers: { Authorization: `Bearer ${accessToken}` } });
  return res.data.bucket.map((b) => ((b.dataset[0].point[0] || {}).value || [{ intVal: 0 }])[0].intVal);
}

module.exports = { fetchDailySteps };
