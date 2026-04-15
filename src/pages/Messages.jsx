import { useState } from "react";
import Layout from "../components/Layout";
import { messages as initialMessages } from "../data/mockData";
import { Send } from "lucide-react";

export default function Messages({ onLogout }) {
  const [conversations, setConversations] = useState(initialMessages);
  const [activeId, setActiveId] = useState(initialMessages[0].id);
  const [input, setInput] = useState("");

  const active = conversations.find((c) => c.id === activeId);

  const sendMessage = () => {
    if (!input.trim()) return;
    const updated = conversations.map((c) =>
      c.id === activeId
        ? { ...c, chat: [...c.chat, { from: "doctor", text: input, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }], lastMessage: input, unread: 0 }
        : c
    );
    setConversations(updated);
    setInput("");
  };

  return (
    <Layout title="Messages" onLogout={onLogout}>
      <div className="flex h-[calc(100vh-10rem)] bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        {/* Sidebar */}
        <div className="w-72 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Messages</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors text-left border-b border-gray-50 ${activeId === c.id ? "bg-blue-50" : ""}`}
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-xs font-semibold shrink-0">
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 truncate">{c.patient}</p>
                    <span className="text-xs text-gray-400 shrink-0 ml-1">{c.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && (
                  <span className="w-5 h-5 bg-blue-600 rounded-full text-white text-xs flex items-center justify-center shrink-0">{c.unread}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-xs font-semibold">
              {active?.avatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{active?.patient}</p>
              <p className="text-xs text-green-500">Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {active?.chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "doctor" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${msg.from === "doctor" ? "bg-blue-600 text-white rounded-br-sm" : "bg-gray-100 text-gray-900 rounded-bl-sm"}`}>
                  <p>{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.from === "doctor" ? "text-blue-200" : "text-gray-400"}`}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-5 py-4 border-t border-gray-100 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={sendMessage}
              className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
