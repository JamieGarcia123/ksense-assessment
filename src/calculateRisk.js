// src/riskCalculator.js
export function calculateRisk(patient) {
  let score = 0;

  // Parse blood pressure
  const [systolic, diastolic] = patient.blood_pressure.split('/').map(Number);

  // --- BLOOD PRESSURE RISK ---
  if (systolic < 120 && diastolic < 80) score += 1;
  else if (systolic < 130 && diastolic < 80) score += 2;
  else if (systolic < 140 || diastolic < 90) score += 3;
  else score += 4;

  // --- TEMPERATURE RISK ---
  if (patient.temperature >= 100.4) score += 3; // fever
  else if (patient.temperature >= 99) score += 2;
  else score += 1;

  // --- AGE RISK ---
  if (patient.age >= 65) score += 3;
  else if (patient.age >= 45) score += 2;
  else score += 1;

  // You can add diagnosis or medication-based modifiers if desired
  if (patient.diagnosis?.toLowerCase().includes('hypertension')) score += 2;
  if (patient.diagnosis?.toLowerCase().includes('diabetes')) score += 2;

  return score;
}
