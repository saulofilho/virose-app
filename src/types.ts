export interface Symptom {
  id: string;
  label: string;
  category: 'classico' | 'meme' | 'mae' | 'trabalho';
  description: string;
  severityScore: number;
}

export interface DiagnosisResult {
  diagnosis: string;
  cid: string;
  certainty: number;
  patientName: string;
  selectedSymptoms: string[];
  customSymptom?: string;
  doctorComments: string[];
  prescription: {
    medication: string;
    dosage: string;
    instructions: string;
  }[];
  homeRemedies: string[];
  restDaysRecommended: number;
  timestamp: string;
}

export interface MedicalCertificateData {
  patientName: string;
  patientId: string;
  daysOfRest: number;
  startDate: string;
  diagnosisName: string;
  cidCode: string;
  doctorName: string;
  doctorCrm: string;
  clinicName: string;
  city: string;
  isStamped: boolean;
  notes: string;
}

export interface CauseItem {
  id: string;
  title: string;
  description: string;
  grandmaAdvice: string;
  color: string;
}
