import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { Calendar, Users, CheckCircle, DollarSign, ArrowRight, Video, MapPin } from "lucide-react";
import { appointments, schedule, doctor } from "../data/mockData";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Total Appointments Today", value: "12", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50", change: "+2 from yesterday" },
  { label: "Patients in Queue", value: "5", icon: Users, color: "text-green-600", bg: "bg-green-50", change: "3 waiting" },
  { label: "Completed Consultations", value: "7", icon: CheckCircle, color: "text-purple-600", bg: "bg-purple-50", change: "58% done" },
  { label: "Today's Earnings", value: "$1,240", icon: DollarSign, color: "text-yellow-600", bg: "bg-yellow-50", change: "+$180 vs avg" },
];

export default function Dashboard({ onLogout }) {
  const navigate = useNavigate();

  return (
    <Layout title="Dashboard" onLogout={onLogout}>
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Good morning, {doctor.name.split(" ")[1]} 👋</h2>
        <p className="text-gray-500 text-sm mt-1">Thursday, April 16, 2026 · Here's your day at a glance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.change}</p>
              </div>
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center`}>
                <s.icon size={20} className={s.color} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Today's Schedule */}
        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Today's Schedule</h3>
            <button onClick={() => navigate("/appointments")} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {schedule.map((item, i) => (
              <div key={i} className={`flex items-center gap-4 p-3 rounded-xl border ${item.status === "current" ? "border-blue-200 bg-blue-50" : "border-gray-100 bg-gray-50"}`}>
                <div className="text-center min-w-[60px]">
                  <p className="text-xs font-semibold text-gray-900">{item.time}</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.patient}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    {item.type === "Online" ? <Video size={12} className="text-purple-500" /> : <MapPin size={12} className="text-gray-400" />}
                    <span className="text-xs text-gray-500">{item.type}</span>
                  </div>
                </div>
                {item.status === "current" && (
                  <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">In Progress</span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button onClick={() => navigate("/queue")} className="w-full justify-center">
              Start Consultation
            </Button>
            <Button variant="outline" onClick={() => navigate("/queue")} className="w-full justify-center">
              View Live Queue
            </Button>
            <Button variant="outline" onClick={() => navigate("/appointments")} className="w-full justify-center">
              Manage Appointments
            </Button>
            <Button variant="outline" onClick={() => navigate("/patients")} className="w-full justify-center">
              Patient Records
            </Button>
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-100">
            <p className="text-sm font-medium text-green-800">Next Patient</p>
            <p className="text-base font-bold text-green-900 mt-1">Maria Lopez</p>
            <p className="text-xs text-green-600 mt-0.5">Token T-002 · ~10 min wait</p>
          </div>
        </Card>
      </div>

      {/* Recent Appointments */}
      <Card className="mt-4 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Recent Appointments</h3>
          <button onClick={() => navigate("/appointments")} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Patient</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Time</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Type</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map((a) => (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3 font-medium text-gray-900">{a.patient}</td>
                  <td className="py-3 px-3 text-gray-500">{a.time}</td>
                  <td className="py-3 px-3"><Badge label={a.type} /></td>
                  <td className="py-3 px-3"><Badge label={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Layout>
  );
}
