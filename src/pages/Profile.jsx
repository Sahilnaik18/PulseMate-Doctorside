import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";
import { doctor } from "../data/mockData";
import { CheckCircle } from "lucide-react";

export default function Profile({ onLogout }) {
  const [form, setForm] = useState({ ...doctor });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Layout title="Profile" onLogout={onLogout}>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">My Profile</h2>
        <p className="text-gray-500 text-sm mt-1">Manage your professional information</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Avatar card */}
        <Card className="p-6 text-center">
          <div className="w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            {form.avatar}
          </div>
          <h3 className="text-lg font-bold text-gray-900">{form.name}</h3>
          <p className="text-gray-500 text-sm">{form.specialty}</p>
          <p className="text-gray-400 text-xs mt-1">{form.clinic}</p>
          <div className="mt-4 flex justify-center">
            <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200">
              ● Available
            </span>
          </div>
        </Card>

        {/* Edit form */}
        <Card className="xl:col-span-2 p-6">
          <h3 className="font-semibold text-gray-900 mb-5">Edit Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Full Name", name: "name" },
              { label: "Specialty", name: "specialty" },
              { label: "Experience", name: "experience" },
              { label: "Clinic", name: "clinic" },
              { label: "Email", name: "email" },
              { label: "Phone", name: "phone" },
            ].map(({ label, name }) => (
              <div key={name}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input
                  type="text"
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Button onClick={handleSave}>Save Changes</Button>
            <Button variant="outline" onClick={() => setForm({ ...doctor })}>Reset</Button>
            {saved && (
              <span className="flex items-center gap-1.5 text-sm text-green-600">
                <CheckCircle size={16} /> Changes saved
              </span>
            )}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
