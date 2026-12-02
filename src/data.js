// Sample content. Replace with your clinic's real details.
export const clinic = {
  name: 'Meadowline Clinic',
  phone: '+91 00000 00000',
  email: 'hello@example.com',
  address: '12 Sample Road, Your City 000000',
}

// open/close are 24-hour clock; days: 0 = Sunday
export const departments = [
  { id: 'general', name: 'General Medicine', open: 8, close: 20, days: [1,2,3,4,5,6],
    text: 'Fever, infections, diabetes, blood pressure and routine check-ups.' },
  { id: 'paediatrics', name: 'Paediatrics', open: 9, close: 17, days: [1,2,3,4,5,6],
    text: 'Growth monitoring, vaccinations and childhood illness.' },
  { id: 'cardiology', name: 'Cardiology', open: 10, close: 16, days: [1,3,5],
    text: 'ECG, echocardiography and long-term heart care.' },
  { id: 'orthopaedics', name: 'Orthopaedics', open: 11, close: 18, days: [2,4,6],
    text: 'Joint pain, fractures, sports injuries and physiotherapy referral.' },
  { id: 'dermatology', name: 'Dermatology', open: 14, close: 19, days: [1,2,4,5],
    text: 'Skin, hair and nail conditions, including allergy review.' },
  { id: 'diagnostics', name: 'Lab & Diagnostics', open: 7, close: 19, days: [0,1,2,3,4,5,6],
    text: 'Blood tests, X-ray and ultrasound with digital reports.' },
]

export const doctors = [
  { name: 'Dr. Asha Example', dept: 'general', role: 'Physician' },
  { name: 'Dr. Rohan Sample', dept: 'paediatrics', role: 'Paediatrician' },
  { name: 'Dr. Meera Placeholder', dept: 'cardiology', role: 'Cardiologist' },
  { name: 'Dr. Imran Demo', dept: 'orthopaedics', role: 'Orthopaedic surgeon' },
  { name: 'Dr. Kavya Specimen', dept: 'dermatology', role: 'Dermatologist' },
  { name: 'Dr. Daniel Mock', dept: 'general', role: 'Family physician' },
]

export const faqs = [
  ['What should I bring to my first visit?', 'A photo ID, past prescriptions and reports, and a list of medicines you take now.'],
  ['Can I walk in without an appointment?', 'Yes. Booked patients are seen first, so walk-ins may wait longer.'],
  ['How do I get my lab reports?', 'Collect them at the front desk, or ask for a digital copy when you give your sample.'],
  ['What if it is an emergency?', 'Call 112 or go to the nearest emergency department. Do not wait for an appointment.'],
]
