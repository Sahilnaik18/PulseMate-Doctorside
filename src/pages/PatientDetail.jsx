import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";
import { patients } from "../data/mockData";
import { ArrowLeft, User, FileText, Upload, Plus, CheckCircle } from "lucide-react";

export default function PatientDetail({ onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = patients.find((p) => p.id === parseInt(id));
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [saved, setSaved] = useState(false);

  if (!patient) return (
    <Layout title="Patient Detail" onLogout={onLogout}>
      <div className="text-center py-20 text-gray-400">Patient not found.</div>
    </Layout>
  );

  const addNote = () => {
    if (!note.trim()) return;
    setNotes([...notes, { text: note, time: new Date().toLocaleTimeString() }]);
    setNote("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Layout title="Patient Detail" onLogout={onLogout}>
      <button onClick={() => navigate("/patients")} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to Patients
      </button>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Personal Info */}
        <Card className="p-6">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 text-2xl font-bold mx-auto mb-3">
              {patient.name.split(" ").map(n => n[0]).join("")}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{patient.name}</h2>
            <p className="text-gray-500 text-sm">{patient.condition}</p>
          </div>
          <div className="space-y-3">
            {[
              ["Age", patient.age],
              ["Gender", patient.gender],
              ["Blood Type", patient.blood],
              ["Last Visit", patient.lastVisit],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-medium text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Medical History + Notes */}
        <div className="xl:col-span-2 space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText size={18} className="text-blue-600" /> Medical History
            </h3>
            <div className="space-y-2">
              {patient.history.map((h, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold shrink-0 mt-0.5">{i + 1}</div>
                  <p className="text-sm text-gray-700">{h}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Add Notes */}
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Plus size={18} className="text-green-600" /> Add Notes
            </h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write consultation notes..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <div className="flex items-center gap-3 mt-3">
              <Button onClick={addNote}>Save Note</Button>
              <Button variant="outline">
                <Upload size={14} /> Upload Prescription
              </Button>
              {saved && <span className="flex items-center gap-1 text-sm text-green-600"><CheckCircle size={14} /> Saved</span>}
            </div>

            {notes.length > 0 && (
              <div className="mt-4 space-y-2">
                {notes.map((n, i) => (
                  <div key={i} className="p-3 bg-green-50 rounded-xl border border-green-100">
                    <p className="text-sm text-gray-800">{n.text}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </Layout>
  );
}
