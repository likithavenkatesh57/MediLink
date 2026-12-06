// Loads every module and checks its exports. No network calls, no real keys.
const test = require('node:test');
const assert = require('node:assert');

test('src/ehr/fetchPatientMedications.js exports fetchPatientMedications', () => {
  assert.strictEqual(typeof require('../src/ehr/fetchPatientMedications').fetchPatientMedications, 'function');
});

test('src/medicare/importClaims.js exports importMedicareClaims', () => {
  assert.strictEqual(typeof require('../src/medicare/importClaims').importMedicareClaims, 'function');
});

test('src/wellness/fetchDailySteps.js exports fetchDailySteps', () => {
  assert.strictEqual(typeof require('../src/wellness/fetchDailySteps').fetchDailySteps, 'function');
});

test('src/portal/sendPortalCode.js exports sendPortalCode', () => {
  assert.strictEqual(typeof require('../src/portal/sendPortalCode').sendPortalCode, 'function');
});

test('tools/staff/syncStaffAccounts.js exports syncStaffAccounts', () => {
  assert.strictEqual(typeof require('../tools/staff/syncStaffAccounts').syncStaffAccounts, 'function');
});

test('src/policy/aiUsagePolicy.js exports approvedAiUses', () => {
  assert.strictEqual(typeof require('../src/policy/aiUsagePolicy').approvedAiUses, 'function');
});

test('app registry loads', () => {
  assert.ok(require('../src/app'));
});
