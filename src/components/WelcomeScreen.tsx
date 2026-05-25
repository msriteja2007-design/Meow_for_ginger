import { Cat, Heart } from "lucide-react";

interface WelcomeScreenProps {
  onNavigate: (screen: "login" | "register") => void;
}

export default function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  return (
    <div id="welcome-screen" className="flex flex-col items-center justify-between min-h-screen bg-stone-50 p-6 text-center">
      {/* Wave decoration or upper design */}
      <div className="w-full flex justify-end">
        <span className="bg-orange-50 text-orange-500 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border border-orange-200">
          <Heart className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
          MeowMate 1.0
        </span>
      </div>

      {/* Main Illustration & Logo area */}
      <div className="flex-1 flex flex-col items-center justify-center my-8">
        <div id="welcome-icon-container" className="w-24 h-24 mb-6 rounded-[24px] bg-orange-100 flex items-center justify-center shadow-lg border-2 border-orange-200 relative animate-fade-in">
          <Cat className="w-14 h-14 text-orange-500" />
          <div className="absolute -bottom-1 -right-1 bg-teal-500 text-white rounded-full p-1 border-2 border-white">
            <Heart className="w-4 h-4 fill-white text-white" />
          </div>
        </div>

        <h1 id="welcome-title" className="text-4xl font-extrabold tracking-tight text-stone-900">
          MeowMate
        </h1>
        <p id="welcome-tagline" className="mt-3 text-stone-605 font-medium max-w-xs text-base">
          “Your cat’s daily care companion”
        </p>

        {/* Decorative elements */}
        <div className="text-stone-400 text-xs mt-6 flex items-center gap-2 font-medium bg-white/50 px-4 py-2 rounded-2xl border border-stone-200">
          <span>🐾 Log Meals</span>
          <span>•</span>
          <span>⏳ Set Reminders</span>
          <span>•</span>
          <span>🩺 Portal</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div id="welcome-actions" className="w-full max-w-sm space-y-3.5 mt-auto">
        <button
          id="btn-go-login"
          onClick={() => onNavigate("login")}
          className="w-full py-3.5 px-4 bg-orange-500 text-white rounded-2xl font-bold font-sans shadow-md hover:bg-orange-650 active:scale-95 transition-all text-center"
        >
          Sign In
        </button>
        <button
          id="btn-go-register"
          onClick={() => onNavigate("register")}
          className="w-full py-3.5 px-4 bg-white text-orange-500 border-2 border-orange-200 rounded-2xl font-bold font-sans hover:bg-stone-50 active:scale-95 transition-all text-center"
        >
          Create Account
        </button>

        <p className="text-stone-400 text-[11px] mt-4 pt-2">
          By signing in, you agree to look after your kitty with endless belly rubs! 🥰
        </p>
      </div>
    </div>
  );
}
