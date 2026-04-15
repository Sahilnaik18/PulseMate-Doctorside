import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";
import { queue as initialQueue } from "../data/mockData";
import { Clock, CheckCircle, User, ArrowRight } from "lucide-react";

export default function Queue({ onLogout }) {
  const [queueList, setQueueList] = useState(initialQueue);
  const [completed, setCompleted] = useState([]);

  const current = queueList.find((q) => q.status === "current");
  const waiting = queueList.filter((q) => q.status === "waiting");

  const markCompleted = () => {
    if (!current) return;
    const updated = queueList.filter((q) => q.id !== current.id);
    setCompleted([...completed, current]);
    if (updated.length > 0) {
      updated[0] = { ...updated[0], status: "current" };
    }
    setQueueList(updated);
  };

  return (
    <Layout title="Live Queue" onLogout={onLogout}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Live Queue</h2>
          <p className="text-gray-500 text-sm mt-1">Real-time patient queue management</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-medium text-green-700">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Current Patient */}
        <div className="xl:col-span-2 space-y-4">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <h3 className="font-semibold text-gray-900">Currently Treating</h3>
            </div>

            {current ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <User size={28} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{current.patient}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">{current.token}</span>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock size={14} />
                        <span>In consultation</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="secondary" onClick={markCompleted} className="gap-2">
                  <CheckCircle size={16} />
                  Mark as Completed
                </Button>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <CheckCircle size={40} className="mx-auto mb-2 text-green-400" />
                <p className="font-medium text-gray-600">Queue is empty</p>
                <p className="text-sm">All patients have been seen</p>
              </div>
            )}
          </Card>

          {/* Waiting List */}
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Waiting Patients ({waiting.length})</h3>
            {waiting.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-4">No patients waiting</p>
            ) : (
              <div className="space-y-3">
                {waiting.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-xs font-bold">
                      {i + 2}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{p.patient}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Clock size={12} className="text-gray-400" />
                        <span className="text-xs text-gray-500">{p.waitTime}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">{p.token}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Stats + Completed */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Queue Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Total in queue</span>
                <span className="font-semibold text-gray-900">{queueList.length}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Completed today</span>
                <span className="font-semibold text-green-600">{completed.length + 7}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-500">Avg wait time</span>
                <span className="font-semibold text-gray-900">~15 min</span>
              </div>
            </div>
          </Card>

          {completed.length > 0 && (
            <Card className="p-5">
              <h3 className="font-semibold text-gray-900 mb-3">Just Completed</h3>
              <div className="space-y-2">
                {completed.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-2.5 bg-green-50 rounded-xl">
                    <CheckCircle size={16} className="text-green-500 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{p.patient}</p>
                      <p className="text-xs text-gray-500">{p.token}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
