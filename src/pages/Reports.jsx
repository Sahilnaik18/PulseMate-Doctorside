import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { reports, patients } from "../data/mockData";
import { FileText, Download, Filter } from "lucide-react";

export default function Reports({ onLogout }) {
  const [filter, setFilter] = useState("All");

  const patientNames = ["All", ...patients.map((p) => p.name)];
  const filtered = filter === "All" ? reports : reports.filter((r) => r.patient === filter);

  return (
    <Layout title="Reports" onLogout={onLogout}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Reports</h2>
          <p className="text-gray-500 text-sm mt-1">Patient diagnostic reports and documents</p>
        </div>
        <Button variant="outline">
          <Filter size={14} /> Filter
        </Button>
      </div>

      {/* Filter by patient */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {patientNames.map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === name ? "bg-blue-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300"}`}
          >
            {name === "All" ? "All Patients" : name.split(" ")[0]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((r) => (
          <Card key={r.id} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <FileText size={20} className="text-blue-600" />
              </div>
              <Badge label={r.status} />
            </div>
            <h4 className="font-semibold text-gray-900 text-sm">{r.type}</h4>
            <p className="text-sm text-gray-500 mt-1">{r.patient}</p>
            <p className="text-xs text-gray-400 mt-1">{r.date}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" className="flex-1 justify-center py-1.5 text-xs">View</Button>
              <Button variant="ghost" className="py-1.5 text-xs">
                <Download size={14} />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Layout>
  );
}
