import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, X, HeartCrack, HelpCircle } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

const CHAT_SUGGESTIONS = [
  "What is dangerous for cats to eat? 🚫",
  "How often should I wash the litter tray? 🧹",
  "My cat is scratching furniture help! 🪵",
  "Is my Orange Tabby allergy prone? 🌾"
];

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "🐾 Meow! I am your **MeowMate AI Veterinary Assistant**. Ask me any question regarding your kitty's diet, allergy risks, grooming, or strange tail positions! \n\n*Note: If you are witnessing severe vomiting or breathing struggles, please contact an emergency clinic immediately!*"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const updatedMessages = [...messages, { role: "user" as const, content: textToSend }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", content: data.text || "Purr... I had a small catnap. Could you ask that again?" }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "😿 Meow! My connection got tangled in a yarn ball. Please check if your server script is active or retry in a few seconds."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="chatbot-container" className="flex flex-col h-[520px] bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
      {/* Bot Chat Header */}
      <div className="bg-stone-50 border-b border-stone-200 p-4 text-stone-900 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-orange-50 rounded-2xl border border-orange-100">
            <Bot className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <h3 className="font-sans font-bold text-sm tracking-tight flex items-center gap-1.5 text-stone-900">
              Ask Meow AI <Sparkles className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
            </h3>
            <span className="text-[10px] text-stone-450 font-medium">Feline Wellness Guardian</span>
          </div>
        </div>
        <span className="text-[10px] bg-orange-50 text-orange-600 border border-orange-100 px-2.5 py-1 rounded-full font-bold">Gemini 3.5</span>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-stone-50/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "js-user-msg justify-end" : "js-ai-msg justify-start"}`}>
            {m.role === "model" && (
              <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-orange-500" />
              </div>
            )}
            
            <div
              className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                m.role === "user"
                  ? "bg-orange-500 text-white font-medium rounded-tr-none"
                  : "bg-white text-stone-850 border border-stone-150 rounded-tl-none prose prose-stone"
              }`}
            >
              {/* Simple format parse helper to support bold styling in responses since we don't need heavy markdown libraries */}
              <div className="whitespace-pre-wrap">
                {m.content.split("\n\n").map((para, pIdx) => (
                  <p key={pIdx} className="mb-2 last:mb-0">
                    {para.split("**").map((tok, tIdx) => (
                      tIdx % 2 === 1 ? <strong key={tIdx} className="font-extrabold text-stone-900">{tok}</strong> : tok
                    ))}
                  </p>
                ))}
              </div>
            </div>

            {m.role === "user" && (
              <div className="w-7 h-7 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-orange-600" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5 justify-start">
            <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center shrink-0 animate-bounce">
              <Bot className="w-4 h-4 text-orange-500" />
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-none p-3.5 text-xs text-stone-400 font-medium italic flex items-center gap-1.5">
              <span>Thinking under blankets...</span>
              <span className="flex gap-0.5 items-center">
                <span className="w-1 h-1 bg-stone-400 rounded-full animate-ping"></span>
                <span className="w-1 h-1 bg-stone-400 rounded-full animate-ping delay-1001"></span>
              </span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestion Bubbles (Only if message count is small) */}
      {messages.length <= 2 && (
        <div className="p-3 bg-stone-50 border-t border-stone-200">
          <p className="text-[10px] text-stone-400 font-bold mb-1.5 flex items-center gap-1 uppercase tracking-wider">
            <HelpCircle className="w-3 h-3 text-orange-400" /> Core Diagnostic Prompts:
          </p>
          <div className="flex gap-2 flex-wrap">
            {CHAT_SUGGESTIONS.map((tag, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendMessage(tag)}
                className="text-[10px] bg-white text-stone-700 border border-stone-200 hover:border-orange-300 font-medium py-1 px-2.5 rounded-full shadow-sm hover:bg-orange-50/35 active:scale-95 transition-all text-left"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Entry Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-3.5 bg-stone-100 border-t border-stone-200 flex gap-2"
      >
        <input
          id="chat-user-input"
          type="text"
          placeholder="Ask about training, food weight, allergic signs..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          className="flex-1 bg-white border border-stone-250 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:ring-2 focus:ring-orange-300 disabled:opacity-50 font-medium"
        />
        <button
          id="btn-chat-send"
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white rounded-xl transition-all disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
