import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";
import { Bell, Clock, Shield, LogOut } from "lucide-react";

const Toggle = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className={`relative w-11 h-6 rounded-full transition-colors ${checked ? "bg-blue-600" : "bg-gray-300"}`}
  >
    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`} />
  </button>
);

export default function Settings({ onLogout }) {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState({
    appointments: true,
    messages: true,
    queue: true,
    reports: false,
  });
  const [availability, setAvailability] = useState({ start: "09:00", end: "17:00" });

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <Layout title="Settings" onLogout={onLogout}>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-500 text-sm mt-1">Manage your preferences and account</p>
      </div>

      <div className="max-w-2xl space-y-4">
        {/* Notifications */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Bell size={18} className="text-blue-600" />
            <h3 className="font-semibold text-gray-900">Notifications</h3>
          </div>
          <div className="space-y-4">
            {[
              { key: "appointments", label: "New Appointments", desc: "Get notified when a new appointment is booked" },
              { key: "messages", label: "Patient Messages", desc: "Receive alerts for new patient messages" },
              { key: "queue", label: "Queue Updates", desc: "Notifications when queue changes" },
              { key: "reports", label: "Report Uploads", desc: "Alert when new reports are uploaded" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
                <Toggle checked={notifs[key]} onChange={(v) => setNotifs({ ...notifs, [key]: v })} />
              </div>
            ))}
          </div>
        </Card>

        {/* Availability */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock size={18} className="text-green-600" />
            <h3 className="font-semibold text-gray-900">Availability Timing</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Time</label>
              <input
                type="time"
                value={availability.start}
                onChange={(e) => setAvailability({ ...availability, start: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">End Time</label>
              <input
                type="time"
                value={availability.end}
                onChange={(e) => setAvailability({ ...availability, end: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <Button className="mt-4">Save Availability</Button>
        </Card>

        {/* Security */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Shield size={18} className="text-purple-600" />
            <h3 className="font-semibold text-gray-900">Security</h3>
          </div>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">Change Password</Button>
            <Button variant="outline" className="w-full justify-start">Two-Factor Authentication</Button>
          </div>
        </Card>

        {/* Logout */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <LogOut size={18} className="text-red-500" />
            <h3 className="font-semibold text-gray-900">Account</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">Sign out of your HealthMate doctor account.</p>
          <Button variant="danger" onClick={handleLogout}>Logout</Button>
        </Card>
      </div>
    </Layout>
  );
}
