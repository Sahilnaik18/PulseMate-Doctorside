import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { appointments } from "../data/mockData";
import { Video, MapPin } from "lucide-react";

export default function Appointments({ onLogout }) {
  const [tab, setTab] = useState("Upcoming");

  const filtered = appointments.filter((a) => a.status === tab);

  return (
    <Layout title="Appointments" onLogout={onLogout}>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Appointments</h2>
        <p className="text-gray-500 text-sm mt-1">Manage your scheduled consultations</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-xl w-fit">
        {["Upcoming", "Completed"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${tab === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
          >
            {t}
            <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${tab === t ? "bg-blue-100 text-blue-700" : "bg-gray-200 text-gray-500"}`}>
              {appointments.filter((a) => a.status === t).length}
            </span>
          </button>
        ))}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Patient Name</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Time</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Condition</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Type</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-12 text-center text-gray-400">No {tab.toLowerCase()} appointments</td></tr>
              ) : filtered.map((a) => (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-xs font-semibold">
                        {a.patient.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="font-medium text-gray-900">{a.patient}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-gray-600">{a.time}</td>
                  <td className="py-3.5 px-4 text-gray-600">{a.condition}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5">
                      {a.type === "Online" ? <Video size={14} className="text-purple-500" /> : <MapPin size={14} className="text-gray-400" />}
                      <Badge label={a.type} />
                    </div>
                  </td>
                  <td className="py-3.5 px-4"><Badge label={a.status} /></td>
                  <td className="py-3.5 px-4">
                    {a.status === "Upcoming" ? (
                      <Button variant="primary" className="py-1.5 text-xs">Start</Button>
                    ) : (
                      <Button variant="outline" className="py-1.5 text-xs">View Notes</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Layout>
  );
}
