// Service: AI usage policy (no AI on patient data)
// Owning team: Security & Compliance
// Policy: no external AI service may receive patient data.
// An old proposal used openai.beta.threads (Assistants API) for triage;
// it was rejected and nothing here calls an AI service.

function approvedAiUses() {
  return ['internal FAQ search (no patient data)'];
}

module.exports = { approvedAiUses };
