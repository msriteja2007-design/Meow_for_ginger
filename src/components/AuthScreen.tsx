import React, { useState } from "react";
import { Mail, Lock, Cat, ArrowLeft, ShieldAlert } from "lucide-react";
import { UserSession } from "../types";

interface AuthScreenProps {
  initialScreen: "login" | "register";
  onAuthSuccess: (session: UserSession) => void;
  onBack: () => void;
}

export default function AuthScreen({ initialScreen, onAuthSuccess, onBack }: AuthScreenProps) {
  const [screen, setScreen] = useState<"login" | "register" | "forgot">(initialScreen);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (screen === "login") {
      if (!email || !password) {
        setError("Please fill out all fields.");
        return;
      }
      // Simulate/Trigger Email-Password Login or Firebase trigger
      onAuthSuccess({ email, isRegistered: true });
    } else if (screen === "register") {
      if (!email || !password || !confirmPassword) {
        setError("Please fill out all fields.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (password.length < 6) {
        setError("Password should be at least 6 characters.");
        return;
      }
      onAuthSuccess({ email, isRegistered: false });
    } else if (screen === "forgot") {
      if (!forgotEmail) {
        setError("Please enter your registered email address.");
        return;
      }
      setInfo(`🐾 A password reset meow-link has been sent to ${forgotEmail}. Please check your spam inbox!`);
    }
  };

  const handleDemoLogin = () => {
    onAuthSuccess({ email: "kitty.lover@meowmate.com", isRegistered: true });
  };

  return (
    <div id="auth-screen" className="flex flex-col min-h-screen bg-stone-50 p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          id="btn-auth-back"
          onClick={() => {
            if (screen === "forgot") {
              setScreen("login");
            } else {
              onBack();
            }
          }}
          className="p-2 bg-white rounded-full shadow-sm hover:bg-stone-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-stone-700" />
        </button>
        <span className="text-xl font-bold font-sans text-stone-850">
          {screen === "login" ? "Sign In" : screen === "register" ? "Register" : "Reset Password"}
        </span>
      </div>

      {/* Hero Icon */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 bg-orange-100 rounded-3xl flex items-center justify-center mb-3">
          <Cat className="w-9 h-9 text-orange-500" />
        </div>
        <h2 className="text-lg font-bold text-stone-850">MeowMate Secure Access</h2>
        <p className="text-stone-500 text-xs text-center px-6">
          Access your pet's schedule, vaccinations, and diary metrics securely.
        </p>
      </div>

      {/* Main card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 w-full max-w-sm mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div id="auth-error" className="p-3 bg-red-50 text-red-600 rounded-xl text-xs flex items-start gap-2 border border-red-150">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {info && (
            <div id="auth-info" className="p-3 bg-emerald-50 text-emerald-700 rounded-xl text-xs border border-emerald-150">
              <span>{info}</span>
            </div>
          )}

          {screen !== "forgot" && (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5 align-middle">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                  <input
                    id="auth-input-email"
                    type="email"
                    placeholder="kitty_parent@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                  <input
                    id="auth-input-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>
              </div>
            </>
          )}

          {screen === "register" && (
            <div>
              <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                <input
                  id="auth-input-confirm"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
            </div>
          )}

          {screen === "forgot" && (
            <div>
              <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
                Enter your account email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                <input
                  id="auth-input-forgot-email"
                  type="email"
                  placeholder="kitty_parent@domain.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
            </div>
          )}

          <button
            id="auth-btn-submit"
            type="submit"
            className="w-full py-3 px-4 bg-orange-500 text-white font-bold rounded-xl text-sm shadow-sm hover:bg-orange-600 active:scale-95 transition-all mt-6"
          >
            {screen === "login" ? "Sign In" : screen === "register" ? "Register Account" : "Send Recovery email"}
          </button>
        </form>

        <div className="mt-4 flex flex-col items-center gap-2">
          {screen === "login" && (
            <>
              <button
                id="btn-forgot-password"
                onClick={() => setScreen("forgot")}
                className="text-xs text-orange-500 font-semibold hover:underline"
              >
                Forgot your password?
              </button>
              <p className="text-xs text-stone-550">
                Don't have an account?{" "}
                <button
                  onClick={() => setScreen("register")}
                  className="text-orange-500 font-bold hover:underline"
                >
                  Register here
                </button>
              </p>
            </>
          )}

          {screen === "register" && (
            <p className="text-xs text-stone-550">
              Already have an account?{" "}
              <button
                onClick={() => setScreen("login")}
                className="text-orange-500 font-bold hover:underline"
              >
                Sign in
              </button>
            </p>
          )}

          {screen === "forgot" && (
            <button
              onClick={() => setScreen("login")}
              className="text-xs text-stone-500 font-bold hover:underline"
            >
              Back to Sign In
            </button>
          )}
        </div>
      </div>

      {/* Demo Account Access Button */}
      <div className="mt-8 flex flex-col items-center">
        <div className="w-full max-w-sm flex items-center my-4">
          <div className="flex-1 border-t border-stone-250"></div>
          <span className="px-3 text-stone-450 text-xs">Or instant preview</span>
          <div className="flex-1 border-t border-stone-250"></div>
        </div>
        
        <button
          id="btn-demo-bypass"
          onClick={handleDemoLogin}
          className="w-full max-w-xs py-2.5 px-4 bg-amber-500/10 border-2 border-amber-500/30 text-amber-900 rounded-xl text-xs font-bold shadow-sm hover:bg-amber-50 transition-all flex items-center justify-center gap-2"
        >
          <span>✨ Fast-Track Demo (Auto setup)</span>
        </button>
        <span className="text-[10px] text-stone-400 mt-1 max-w-xs text-center">
          Launches a pre-configured profile with full interactive logging data instantly!
        </span>
      </div>
    </div>
  );
}
