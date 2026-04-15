const variants = {
  Upcoming: "bg-blue-50 text-blue-700",
  Completed: "bg-green-50 text-green-700",
  Online: "bg-purple-50 text-purple-700",
  Offline: "bg-gray-100 text-gray-700",
  Normal: "bg-green-50 text-green-700",
  Abnormal: "bg-red-50 text-red-700",
  Review: "bg-yellow-50 text-yellow-700",
  current: "bg-green-50 text-green-700",
  waiting: "bg-blue-50 text-blue-700",
};

export default function Badge({ label }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[label] || "bg-gray-100 text-gray-700"}`}>
      {label}
    </span>
  );
}
