import axios from 'axios';
import dotenv from 'dotenv';
import { calculateRisk } from './calculateRisk.js';

dotenv.config();

const PATIENTS_URL = 'https://assessment.ksensetech.com/api/patients';
const SUBMIT_URL = 'https://assessment.ksensetech.com/api/submit-assessment';
const API_KEY = process.env.API_KEY;

async function fetchPatients() {
  try {
    const response = await axios.get(PATIENTS_URL, {
      headers: { 'X-API-Key': API_KEY },
    });
console.log('Raw API response:', response.data);

    console.log('✅ Fetched data:', response.data.data);
    return response.data.data;
  } catch (err) {
    console.error('Error fetching patients:', err.response?.data || err.message);
    return [];
  }
}

function classifyPatients(patients) {
  const results = {
    high_risk_patients: [],
    fever_patients: [],
    data_quality_issues: []
  };

  patients.forEach(p => {
    // Calculate risk
    const risk = calculateRisk(p);
    if (risk >= 8) results.high_risk_patients.push(p.patient_id);

    // Fever check
    if (p.temperature >= 100.4) results.fever_patients.push(p.patient_id);

    // Data quality check
    if (!p.patient_id || !p.temperature) results.data_quality_issues.push(p.patient_id);
  });

  return results;
}

async function submitAssessment() {
  const patients = await fetchPatients(); // fetch first
  if (!patients.length) {
    console.error('No patients to submit.');
    return;
  }

  const results = classifyPatients(patients);

  try {
    const response = await axios.post(SUBMIT_URL, results, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      }
    });
    console.log('Assessment Results:', response.data);
  } catch (error) {
    console.error('Submission failed:', error.response?.data || error.message);
  }
}

// Run the assessment
submitAssessment();
