
import { Sun, Moon } from "lucide-react";
import { useChat } from "../context/ChatContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useChat();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg hover:bg-white/10"
      title="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}
    </button>
  );
}
