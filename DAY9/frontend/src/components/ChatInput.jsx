
import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { useChat } from "../context/ChatContext";

export default function ChatInput() {
  const [input, setInput] = useState("");
  const { sendMessage, loading } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim() || loading) return;

    sendMessage(input);
    setInput("");
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-4 pb-5">
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-3 bg-[#303030]
        border border-white/10 rounded-2xl p-3"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Ask Gemini anything..."
          rows={1}
          maxLength={10000}
          className="flex-1 resize-none bg-transparent
          text-white outline-none p-2 max-h-32"
        />

        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="bg-white text-black rounded-xl p-3
          disabled:opacity-40 hover:bg-gray-200"
        >
          <ArrowUp size={20} />
        </button>
      </form>

      <p className="text-center text-xs text-gray-500 mt-3">
        Gemini AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}
