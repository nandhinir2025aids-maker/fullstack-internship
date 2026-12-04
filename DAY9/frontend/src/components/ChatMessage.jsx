
import { Bot, User } from "lucide-react";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className="flex gap-4 max-w-3xl mx-auto py-6 px-4">
      <div
        className={`w-9 h-9 rounded-full flex items-center
        justify-center shrink-0 ${
          isUser ? "bg-blue-600" : "bg-emerald-600"
        }`}
      >
        {isUser ? <User size={19} /> : <Bot size={19} />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-semibold mb-2">
          {isUser ? "You" : "Gemini"}
        </p>

        <p
          className={`whitespace-pre-wrap break-words leading-7 ${
            message.isError ? "text-red-400" : ""
          }`}
        >
          {message.text}
        </p>
      </div>
    </div>
  );
}
