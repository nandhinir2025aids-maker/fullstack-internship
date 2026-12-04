
import { useState } from "react";
import { Menu, Trash2 } from "lucide-react";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import ThemeToggle from "./components/ThemeToggle";

import { useChat } from "./context/ChatContext";

function App() {
  const { theme, clearChat } = useChat();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dark = theme === "dark";

  return (
    <div
      className={`h-screen flex overflow-hidden ${
        dark
          ? "bg-[#212121] text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <Sidebar
        onNewChat={clearChat}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <main className="flex-1 min-w-0 flex flex-col">
        <header className={`h-16 flex items-center justify-between px-5 border-b ${
          dark ? "border-white/10" : "border-gray-200"
        }`}>
          <div className="flex items-center gap-3">
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>

            <h1 className="font-semibold">Gemini Chat</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={clearChat}
              className="p-2 rounded-lg hover:bg-white/10"
              title="Clear chat"
            >
              <Trash2 size={19} />
            </button>

            <ThemeToggle />
          </div>
        </header>

        <ChatWindow />

        <ChatInput />
      </main>
    </div>
  );
}

export default App;
