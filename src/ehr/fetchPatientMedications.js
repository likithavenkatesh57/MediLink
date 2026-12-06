// Service: Portal medication list from the EHR
// Owning team: Clinical Integrations
const axios = require('axios');

const FHIR_BASE = process.env.FHIR_BASE || 'https://fhir-ehr.cerner.com/dstu2/tenant-placeholder';

async function fetchPatientMedications(patientId, token) {
  const headers = { Accept: 'application/json+fhir', Authorization: `Bearer ${token}` };
  const patient = await axios.get(`${FHIR_BASE}/Patient/${patientId}`, { headers });
  const orders = await axios.get(`${FHIR_BASE}/MedicationOrder`, { headers, params: { patient: patientId } });
  return {
    name: patient.data.name && patient.data.name[0] ? patient.data.name[0].text : null,
    medications: (orders.data.entry || []).map((e) => e.resource.medicationCodeableConcept.text),
  };
}

module.exports = { fetchPatientMedications };
