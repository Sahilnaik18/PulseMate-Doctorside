export const doctor = {
  name: "Dr. Sarah Mitchell",
  specialty: "Cardiologist",
  experience: "12 years",
  clinic: "HealthMate Medical Center",
  email: "sarah.mitchell@healthmate.com",
  phone: "+1 (555) 234-5678",
  avatar: "SM",
};

export const appointments = [
  { id: 1, patient: "James Carter", age: 45, time: "09:00 AM", type: "Online", status: "Upcoming", condition: "Hypertension" },
  { id: 2, patient: "Maria Lopez", age: 32, time: "09:45 AM", type: "Offline", status: "Upcoming", condition: "Diabetes" },
  { id: 3, patient: "Robert Kim", age: 58, time: "10:30 AM", type: "Online", status: "Completed", condition: "Arrhythmia" },
  { id: 4, patient: "Emily Chen", age: 27, time: "11:15 AM", type: "Offline", status: "Completed", condition: "Anxiety" },
  { id: 5, patient: "David Brown", age: 63, time: "12:00 PM", type: "Online", status: "Upcoming", condition: "Heart Failure" },
  { id: 6, patient: "Lisa Wang", age: 41, time: "02:00 PM", type: "Offline", status: "Upcoming", condition: "Cholesterol" },
  { id: 7, patient: "Tom Harris", age: 55, time: "02:45 PM", type: "Online", status: "Completed", condition: "Chest Pain" },
];

export const queue = [
  { id: 1, patient: "James Carter", token: "T-001", waitTime: "Now", status: "current" },
  { id: 2, patient: "Maria Lopez", token: "T-002", waitTime: "~10 min", status: "waiting" },
  { id: 3, patient: "David Brown", token: "T-003", waitTime: "~25 min", status: "waiting" },
  { id: 4, patient: "Lisa Wang", token: "T-004", waitTime: "~40 min", status: "waiting" },
  { id: 5, patient: "Anna Scott", token: "T-005", waitTime: "~55 min", status: "waiting" },
];

export const patients = [
  { id: 1, name: "James Carter", age: 45, condition: "Hypertension", lastVisit: "Apr 14, 2026", gender: "Male", blood: "A+", history: ["Prescribed Lisinopril 10mg", "Blood pressure monitoring advised", "Follow-up in 2 weeks"] },
  { id: 2, name: "Maria Lopez", age: 32, condition: "Type 2 Diabetes", lastVisit: "Apr 10, 2026", gender: "Female", blood: "O+", history: ["Metformin 500mg prescribed", "Diet plan provided", "HbA1c test ordered"] },
  { id: 3, name: "Robert Kim", age: 58, condition: "Arrhythmia", lastVisit: "Apr 8, 2026", gender: "Male", blood: "B+", history: ["ECG performed", "Referred to electrophysiologist", "Beta-blockers prescribed"] },
  { id: 4, name: "Emily Chen", age: 27, condition: "Anxiety Disorder", lastVisit: "Apr 5, 2026", gender: "Female", blood: "AB-", history: ["Therapy sessions recommended", "Sertraline 50mg prescribed", "Follow-up in 1 month"] },
  { id: 5, name: "David Brown", age: 63, condition: "Heart Failure", lastVisit: "Apr 2, 2026", gender: "Male", blood: "O-", history: ["Echocardiogram ordered", "Furosemide prescribed", "Low sodium diet advised"] },
  { id: 6, name: "Lisa Wang", age: 41, condition: "High Cholesterol", lastVisit: "Mar 28, 2026", gender: "Female", blood: "A-", history: ["Atorvastatin 20mg prescribed", "Lipid panel ordered", "Exercise plan provided"] },
];

export const reports = [
  { id: 1, patient: "James Carter", type: "Blood Pressure Report", date: "Apr 14, 2026", status: "Normal" },
  { id: 2, patient: "Maria Lopez", type: "HbA1c Test", date: "Apr 10, 2026", status: "Abnormal" },
  { id: 3, patient: "Robert Kim", type: "ECG Report", date: "Apr 8, 2026", status: "Review" },
  { id: 4, patient: "Emily Chen", type: "Anxiety Assessment", date: "Apr 5, 2026", status: "Normal" },
  { id: 5, patient: "David Brown", type: "Echocardiogram", date: "Apr 2, 2026", status: "Abnormal" },
  { id: 6, patient: "Lisa Wang", type: "Lipid Panel", date: "Mar 28, 2026", status: "Review" },
];

export const messages = [
  {
    id: 1, patient: "James Carter", avatar: "JC", lastMessage: "Thank you doctor, I'll follow the prescription.", time: "10:32 AM", unread: 0,
    chat: [
      { from: "patient", text: "Good morning Doctor, I've been feeling dizzy lately.", time: "09:15 AM" },
      { from: "doctor", text: "Good morning James. How long has this been going on?", time: "09:18 AM" },
      { from: "patient", text: "About 3 days now. Especially in the mornings.", time: "09:20 AM" },
      { from: "doctor", text: "Please check your blood pressure twice daily and share the readings. I'll adjust your medication if needed.", time: "09:25 AM" },
      { from: "patient", text: "Thank you doctor, I'll follow the prescription.", time: "10:32 AM" },
    ]
  },
  {
    id: 2, patient: "Maria Lopez", avatar: "ML", lastMessage: "Should I continue the same dosage?", time: "Yesterday", unread: 2,
    chat: [
      { from: "patient", text: "Doctor, my sugar levels have been fluctuating.", time: "Yesterday" },
      { from: "doctor", text: "Please share your readings for the past week.", time: "Yesterday" },
      { from: "patient", text: "Should I continue the same dosage?", time: "Yesterday" },
    ]
  },
  {
    id: 3, patient: "David Brown", avatar: "DB", lastMessage: "I'll come in for the test tomorrow.", time: "Apr 14", unread: 0,
    chat: [
      { from: "doctor", text: "David, please come in for your echocardiogram.", time: "Apr 14" },
      { from: "patient", text: "I'll come in for the test tomorrow.", time: "Apr 14" },
    ]
  },
];

export const schedule = [
  { time: "09:00 AM", patient: "James Carter", type: "Online", status: "current" },
  { time: "09:45 AM", patient: "Maria Lopez", type: "Offline", status: "upcoming" },
  { time: "10:30 AM", patient: "Robert Kim", type: "Online", status: "upcoming" },
  { time: "11:15 AM", patient: "Emily Chen", type: "Offline", status: "upcoming" },
  { time: "12:00 PM", patient: "David Brown", type: "Online", status: "upcoming" },
];
