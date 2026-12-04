
import { Plus, MessageSquare, PanelLeftClose } from "lucide-react";

export default function Sidebar({ onNewChat, mobileOpen, onClose }) {
  return (
    <aside
      className={`${
        mobileOpen ? "flex" : "hidden"
      } md:flex fixed md:static z-30 inset-y-0 left-0
      w-64 flex-col bg-[#171717] text-white
      border-r border-white/10 p-4`}
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl font-bold">Gemini AI</h1>

        <button onClick={onClose} className="md:hidden">
          <PanelLeftClose size={20} />
        </button>
      </div>

      <button
        onClick={onNewChat}
        className="flex items-center gap-3 p-3 rounded-xl
        border border-white/20 hover:bg-white/10 transition"
      >
        <Plus size={20} />
        <span>New Chat</span>
      </button>

      <div className="mt-8">
        <p className="text-xs text-gray-400 mb-4">
          YOUR CHATS
        </p>

        <div className="flex items-center gap-3 text-gray-300 p-2">
          <MessageSquare size={18} />
          <span className="text-sm">Current conversation</span>
        </div>
      </div>

      <div className="mt-auto text-xs text-gray-500">
        Powered by Google Gemini
      </div>
    </aside>
  );
}
