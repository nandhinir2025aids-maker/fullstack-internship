
import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import { useChat } from "../context/ChatContext";
import ChatMessage from "./ChatMessage";

export default function ChatWindow() {
  const { messages, loading } = useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center
        justify-center text-center px-4">
          <div className="bg-emerald-500/10 p-5 rounded-full mb-6">
            <Sparkles size={35} className="text-emerald-400" />
          </div>

          <h2 className="text-3xl font-semibold mb-3">
            What can I help with?
          </h2>

          <p className="text-gray-400">
            Ask anything and start chatting with Gemini AI.
          </p>
        </div>
      ) : (
        <div className="py-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {loading && (
            <div className="max-w-3xl mx-auto px-4 py-6 flex gap-4">
              <div className="w-9 h-9 rounded-full bg-emerald-600
              flex items-center justify-center">
                <Sparkles size={19} />
              </div>

              <div className="flex items-center gap-2 text-gray-400">
                <span>Gemini is thinking</span>
                <span className="animate-pulse">•••</span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
