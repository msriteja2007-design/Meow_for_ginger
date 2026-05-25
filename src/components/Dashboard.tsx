import React, { useState, useEffect } from "react";
import {
  Cat,
  Sparkles,
  Calendar,
  Gift,
  Bell,
  Scale,
  Plus,
  Trash2,
  Lock,
  Bot,
  Compass,
  MessageSquare,
  ShieldAlert,
  ClipboardList,
  ChevronRight,
  TrendingUp,
  Image as ImageIcon,
  DollarSign,
  Heart,
  Share2,
  Camera
} from "lucide-react";
import { CatProfile, CatReminder, ExpenseRecord, CatMood, DiaryEntry } from "../types";
import BirthdayCountdown from "./BirthdayCountdown";

interface DashboardProps {
  profile: CatProfile;
  reminders: CatReminder[];
  expenses: ExpenseRecord[];
  entries: DiaryEntry[];
  onNavigate: (tab: string) => void;
  onEditProfile: () => void;
  onAddExpense: (rec: ExpenseRecord) => void;
  onDeleteExpense: (id: string) => void;
  onLogout: () => void;
}

const DEFAULT_GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=300"
];

export default function Dashboard({
  profile,
  reminders,
  expenses,
  entries,
  onNavigate,
  onEditProfile,
  onAddExpense,
  onDeleteExpense,
  onLogout
}: DashboardProps) {
  // Local state for interactive gallery
  const [gallery, setGallery] = useState<string[]>(() => {
    const saved = localStorage.getItem("meowmate_gallery");
    return saved ? JSON.parse(saved) : DEFAULT_GALLERY_IMAGES;
  });
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const [showGalleryInput, setShowGalleryInput] = useState(false);

  // Local state for active kitty mood selection
  const [activeMood, setActiveMood] = useState<CatMood>(() => {
    if (entries.length > 0) {
      return entries[0].mood; // default to latest logged mood if available
    }
    return "playful";
  });

  // Local state for fast manual expense log modal
  const [expDesc, setExpDesc] = useState("");
  const [expAmt, setExpAmt] = useState("");
  const [expCat, setExpCat] = useState<ExpenseRecord["category"]>("Food");

  // Local state for Lost Cat Emergency card display toggles
  const [showLostCard, setShowLostCard] = useState(false);
  const [contactPhone, setContactPhone] = useState("555-0199");
  const [rewardAmount, setRewardAmount] = useState("500");
  const [lostLocation, setLostLocation] = useState("Sunnyvale Suburbs");

  // Local state for chat triggers in workspace view
  const [showQuickChat, setShowQuickChat] = useState(false);

  useEffect(() => {
    localStorage.setItem("meowmate_gallery", JSON.stringify(gallery));
  }, [gallery]);

  // BIRTHDAY COUNTDOWN ENGINE
  const getBirthdayCountdown = () => {
    if (!profile.birthday) return "N/A";
    const bdayParts = profile.birthday.split("-");
    if (bdayParts.length !== 3) return "N/A";

    const birthDate = new Date(profile.birthday);
    const today = new Date();
    
    // Set next birthday year to current year first
    let nextBday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    
    // If next birthday is already passed in current year, advance to next year
    if (nextBday.getTime() < today.getTime()) {
      nextBday.setFullYear(today.getFullYear() + 1);
    }

    const msDiff = nextBday.getTime() - today.getTime();
    const daysLeft = Math.ceil(msDiff / (1000 * 60 * 60 * 24));
    
    if (daysLeft === 365 || (birthDate.getMonth() === today.getMonth() && birthDate.getDate() === today.getDate())) {
      return "🎂 Today is Luna's Birthday! Happy Meowday! 🎉";
    }
    return `${daysLeft} days left`;
  };

  const handleAddGalleryImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryUrl.trim()) return;
    setGallery(prev => [...prev, newGalleryUrl.trim()]);
    setNewGalleryUrl("");
    setShowGalleryInput(false);
  };

  const handleDeleteGalleryImage = (idx: number) => {
    setGallery(prev => prev.filter((_, i) => i !== idx));
  };

  const handleLocalExpenseAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expDesc || !expAmt) return;
    const newExp: ExpenseRecord = {
      id: "exp_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      category: expCat,
      description: expDesc,
      amount: parseFloat(expAmt)
    };
    onAddExpense(newExp);
    setExpDesc("");
    setExpAmt("");
  };

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const activeRemindersList = reminders.filter(r => r.active).slice(0, 3);

  return (
    <div id="dashboard-container" className="pb-28 bg-stone-50 min-h-screen">
      {/* Visual Header Grid with Profile quick view */}
      <div className="bg-white p-6 rounded-b-[45px] border-b border-stone-200 shadow-[0_4px_12px_rgba(85,75,65,0.03)] text-stone-850">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-orange-50 rounded-2xl border border-orange-100">
              <Cat className="w-5 h-5 text-orange-500" />
            </span>
            <span className="text-sm font-sans font-extrabold tracking-tight text-stone-900">MeowMate Dashboard</span>
          </div>
          <button
            id="btn-logout"
            onClick={onLogout}
            className="text-xs bg-stone-100 hover:bg-stone-200 border border-stone-200 px-3 py-1.5 rounded-full font-bold transition-all text-stone-605"
          >
            Logout
          </button>
        </div>

        {/* HERO PET PREVIEW DETAIL */}
        <div className="flex gap-4 items-center">
          <img
            id="dash-kitty-avatar"
            src={profile.photoUrl}
            alt={profile.catName}
            className="w-18 h-18 rounded-[24px] border-2 border-orange-200 object-cover shadow-sm bg-orange-50"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 id="dash-kitty-name" className="text-2xl font-black font-sans tracking-tight text-stone-900 truncate">
                {profile.catName}
              </h1>
              <span className="bg-orange-50 text-orange-500 border border-orange-200 font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                {profile.breed || "Orange Tabby"}
              </span>
            </div>
            
            <p className="text-stone-500 text-xs mt-1 font-semibold">
              Co-parented by <strong className="text-stone-850 font-bold">{profile.ownerName}</strong>
            </p>
            <div className="flex gap-3 text-[10px] text-stone-400 font-bold mt-1.5">
              <span>🎂 {profile.age || "Unknown Age"}</span>
              <span>•</span>
              <span className="text-orange-500">{profile.gender === "Female" ? "Female 🎀" : "Male 👔"}</span>
            </div>
          </div>

          <button
            id="btn-edit-kitty"
            onClick={onEditProfile}
            className="px-3 py-2 bg-orange-500 text-white rounded-2xl shadow-sm hover:bg-orange-650 active:scale-95 transition-all text-xs font-bold shrink-0"
            title="Edit configuration details"
          >
            Edit Profile
          </button>
        </div>
      </div>

      <div className="p-4 max-w-sm sm:max-w-md mx-auto space-y-4">
        {/* BIRTHDAY COUNTDOWN CARD */}
        <BirthdayCountdown birthdayString={profile.birthday || ""} catName={profile.catName} />

        {/* FEEDING AND HEALTH INDICATORS SUMMARY GRID */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-white p-4.5 rounded-3xl border border-stone-150 flex flex-col justify-between" id="dash-favfood-card">
            <span className="text-[10px] text-stone-450 uppercase font-extrabold tracking-wider block">Favorite Diet</span>
            <span className="text-xs text-stone-850 font-bold mt-1 text-orange-600 leading-tight">
              {profile.favoriteFood || "Salmon wet bowl"}
            </span>
            <div className="border-t border-stone-100 pt-2 mt-2.5 flex items-center justify-between text-[10px] text-stone-500">
              <span>Allergies:</span>
              <span className="font-bold text-stone-605 truncate max-w-[80px]">
                {profile.foodAllergies || "None declared"}
              </span>
            </div>
          </div>

          <div className="bg-white p-4.5 rounded-3xl border border-stone-150 flex flex-col justify-between select-none" id="dash-immunization-card">
            <span className="text-[10px] text-stone-450 uppercase font-extrabold tracking-wider block">Vaccine status</span>
            <span className={`text-xs font-bold mt-1 inline-block ${
              profile.vaccinationStatus === "Up to Date" ? "text-emerald-600" : "text-amber-600 animate-pulse"
            }`}>
              {profile.vaccinationStatus}
            </span>
            <div className="border-t border-stone-100 pt-2 mt-2.5 flex items-center justify-between text-[10px] text-stone-500">
              <span>Sterilized:</span>
              <span className="font-extrabold text-stone-600">
                {profile.neuteredStatus === "Neutered/Spayed" ? "Yes ✂️" : "No ⏳"}
              </span>
            </div>
          </div>
        </div>

        {/* INTERACTIVE MOOD SELECTOR */}
        <div className="bg-white rounded-3xl p-4.5 shadow-xs border border-stone-150 space-y-3.5" id="mood-picker-widget">
          <div className="flex justify-between items-center border-b pb-1.5">
            <h3 className="text-xs font-sans font-extrabold text-stone-800 uppercase tracking-wider flex items-center gap-1">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> Active Kitty Mood Index
            </h3>
            <span className="text-[10px] bg-orange-50 text-orange-600 font-extrabold px-2 py-0.5 rounded-full capitalize">
              Today: {activeMood}
            </span>
          </div>

          <div className="flex gap-2 justify-center overflow-x-auto py-0.5">
            {[
              { val: "playful", emo: "⚡", style: "border-amber-300 bg-amber-50" },
              { val: "sleepy", emo: "💤", style: "border-blue-200 bg-blue-50" },
              { val: "angry", emo: "😾", style: "border-red-200 bg-red-50" },
              { val: "cuddly", emo: "🥰", style: "border-rose-200 bg-rose-50" },
              { val: "sick", emo: "🤒", style: "border-teal-200 bg-teal-50" },
              { val: "active", emo: "🏃‍♂️", style: "border-emerald-250 bg-emerald-50" }
            ].map((m) => (
              <button
                key={m.val}
                type="button"
                onClick={() => setActiveMood(m.val as CatMood)}
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg shadow-xs transition-all ${
                  activeMood === m.val
                    ? "scale-115 ring-2 ring-orange-400 border-orange-500"
                    : "opacity-60 border-stone-200 scale-100"
                } ${m.style}`}
                title={`Mark mood as ${m.val}`}
                id={`mood-btn-${m.val}`}
              >
                {m.emo}
              </button>
            ))}
          </div>
        </div>

        {/* CORE bento REDIRECT BUTTONS GRID */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold text-stone-400 tracking-widest px-1">App Portals</span>
          <div className="grid grid-cols-3 gap-2.5" id="dashboard-grid-links">
            {[
              { label: "Feeding", color: "bg-orange-500 hover:bg-orange-600 text-white", click: () => onNavigate("feeding") },
              { label: "Reminders", color: "bg-amber-400 hover:bg-amber-500 text-stone-900", click: () => onNavigate("reminders") },
              { label: "Diary", color: "bg-rose-400 hover:bg-rose-500 text-white", click: () => onNavigate("diary") },
              { label: "Health Portal", color: "bg-teal-500 hover:bg-teal-600 text-white", click: () => onNavigate("health") },
              { label: "Finances", color: "bg-emerald-500 hover:bg-emerald-600 text-white", click: () => onNavigate("finances") },
              { label: "Photo Gallery", color: "bg-pink-500 hover:bg-pink-600 text-white", click: () => onNavigate("gallery") },
              { label: "Breed Facts", color: "bg-indigo-500 hover:bg-indigo-600 text-white", click: () => onNavigate("facts") },
              { label: "Meow TV", color: "bg-sky-500 hover:bg-sky-600 text-white", click: () => onNavigate("videos") },
              { label: "Kitty Store", color: "bg-lime-500 hover:bg-lime-605 text-stone-900", click: () => onNavigate("store") },
              { label: "Ask Meow AI", color: "bg-purple-500 hover:bg-purple-600 text-white", click: () => onNavigate("chat") },
              { label: "Edit Profile", color: "bg-cyan-500 hover:bg-cyan-600 text-white", click: () => onEditProfile() },
              { label: "Lost Flier", color: "bg-red-500 hover:bg-red-650 text-white", click: () => document.getElementById("lost-cat-portal-card")?.scrollIntoView({ behavior: "smooth" }) }
            ].map((btn, index) => (
              <button
                key={index}
                id={`portal-btn-${btn.label.toLowerCase().replace(" ", "-")}`}
                onClick={btn.click}
                className={`py-3 px-1 rounded-2xl flex flex-col items-center justify-center text-center font-bold font-sans transition-all active:scale-95 shadow-xs ${btn.color}`}
              >
                <span className="text-xs">{btn.label}</span>
                <ChevronRight className="w-3.5 h-3.5 mt-1" />
              </button>
            ))}
          </div>
        </div>

        {/* SUMMARY: ACTIVE REMINDERS (NEXT SCHEDULED CHECKS) */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-stone-150 space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-xs font-sans font-extrabold text-stone-800 uppercase tracking-wider flex items-center gap-1">
              <Bell className="w-4 h-4 text-orange-500 animate-swing" /> Upcoming Scheduled alerts
            </h3>
            <button
              onClick={() => onNavigate("reminders")}
              className="text-[10px] text-orange-600 font-extrabold hover:underline"
            >
              See all
            </button>
          </div>

          <div className="space-y-2">
            {activeRemindersList.length === 0 ? (
              <p className="text-stone-400 text-xs italic">No active routines configured for today.</p>
            ) : (
              activeRemindersList.map((rem) => (
                <div key={rem.id} className="flex justify-between items-center bg-stone-50 p-2.5 rounded-xl text-xs border border-stone-100">
                  <span className="font-extrabold text-stone-800">🐾 {rem.type}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-stone-500">{rem.time}</span>
                    <span className="text-[8px] bg-amber-50 text-amber-800 uppercase font-extrabold px-1.5 py-0.5 rounded-md">
                      {rem.frequency}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* LOST CAT EMERGENCY GENERATION SECTION */}
        <div id="lost-cat-portal-card" className="bg-white rounded-3xl p-5 shadow-xs border border-stone-150 space-y-3">
          <div className="flex justify-between items-center border-b pb-1.5">
            <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-red-500 fill-red-500" /> Lost Cat Flier Generator 📢
            </h3>
            <button
              id="lost-card-toggle"
              onClick={() => setShowLostCard(!showLostCard)}
              className="text-[10px] text-red-600 font-extrabold uppercase hover:underline"
            >
              {showLostCard ? "Hide Card" : "Preview Flier"}
            </button>
          </div>

          <p className="text-[11px] text-stone-500">
            In case your kitty slips out, generate a high-contrast missing flyer with your custom inputs instantly:
          </p>

          {showLostCard ? (
            <div className="bg-red-600 text-white rounded-2xl p-5 border-4 border-white shadow-lg space-y-3 animate-fade-in relative" id="print-lost-panel">
              <div className="text-center space-y-1">
                <span className="bg-white text-red-650 text-[11px] font-black px-4 py-1 rounded-full uppercase tracking-widest block mx-auto max-w-fit shadow-xs">
                  🚨 REWARD: ${rewardAmount}
                </span>
                <h2 className="text-2xl font-black font-sans uppercase">MISSING CAT</h2>
              </div>

              {/* Flyer media preview split */}
              <div className="flex gap-3 bg-white/10 p-2 rounded-xl">
                <img
                  src={profile.photoUrl}
                  alt={profile.catName}
                  className="w-20 h-20 rounded-lg object-cover bg-stone-100 border border-white"
                />
                <div className="text-xs space-y-0.5">
                  <p>Name: <strong className="font-extrabold uppercase">{profile.catName}</strong></p>
                  <p>Breed: <strong className="font-bold">{profile.breed}</strong></p>
                  <p>Age: <strong className="font-bold">{profile.age}</strong></p>
                  <p>Gender: <strong className="font-bold">{profile.gender}</strong></p>
                </div>
              </div>

              <div className="text-xs space-y-1 font-semibold text-red-50">
                <p>📍 Lost Area: <strong className="text-amber-200">{lostLocation}</strong></p>
                <p>📎 Vet Notes: {profile.healthNotes || "Very friendly, answers to names."}</p>
              </div>

              <div className="bg-white text-stone-900 rounded-xl p-2.5 text-center shadow-xs">
                <span className="text-[9px] uppercase font-bold text-stone-500 block">Please Contact Owner</span>
                <strong className="text-sm font-mono font-black text-red-600 tracking-wide block">{contactPhone}</strong>
              </div>

              {/* Print action helper button */}
              <button
                type="button"
                onClick={() => alert(`📋 Flier details compiled safely! You can save this screen as an emergency PDF.`)}
                className="w-full py-1.5 bg-white/20 hover:bg-white/30 text-white text-[10px] font-extrabold uppercase rounded-lg border border-white/40 tracking-wider flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Export Emergency flier</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 text-[10px]">
              <div>
                <label className="text-[9px] font-bold text-stone-500 uppercase">Phone contact</label>
                <input
                  id="lost-phone-input"
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-250 rounded-lg"
                />
              </div>
              <div>
                <label className="text-[9px] font-bold text-stone-500 uppercase">Reward amount</label>
                <input
                  id="lost-reward-input"
                  type="text"
                  value={rewardAmount}
                  onChange={(e) => setRewardAmount(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-250 rounded-lg"
                />
              </div>
              <div>
                <label className="text-[9px] font-bold text-stone-500 uppercase">Lost location</label>
                <input
                  id="lost-loc-input"
                  type="text"
                  value={lostLocation}
                  onChange={(e) => setLostLocation(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-250 rounded-lg"
                />
              </div>
            </div>
          )}
        </div>

        {/* PHOTO GALLERY SECTION */}
        <div id="photo-gallery-card" className="bg-white rounded-3xl p-5 shadow-xs border border-stone-150 space-y-3.5">
          <div className="flex justify-between items-center border-b pb-1.5">
            <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-orange-500" /> Pet Photo Gallery
            </h3>
            <button
              onClick={() => setShowGalleryInput(!showGalleryInput)}
              className="text-[10px] text-orange-600 font-extrabold uppercase"
            >
              {showGalleryInput ? "Close" : "Add Photo"}
            </button>
          </div>

          {showGalleryInput && (
            <form onSubmit={handleAddGalleryImage} className="flex gap-2 animate-fade-in" id="form-gallery-add">
              <input
                id="gallery-input-url"
                type="text"
                required
                placeholder="Paste kitten picture URL link..."
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                className="flex-1 bg-stone-50 border border-stone-250 rounded-xl px-3 py-2 text-xs outline-none"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-3 text-xs font-bold font-sans"
              >
                Add
              </button>
            </form>
          )}

          {/* GALLERY GRID (3 COLUMNS) */}
          <div className="grid grid-cols-3 gap-2">
            {gallery.map((url, index) => (
              <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border border-stone-100 group shrink-0 shadow-xs">
                <img src={url} alt={`Gallery index ${index}`} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                <button
                  type="button"
                  onClick={() => handleDeleteGalleryImage(index)}
                  className="absolute top-1 right-1 p-1 bg-black/60 hover:bg-black text-white rounded-md opacity-0 group-hover:opacity-100 transition-all text-[8px]"
                  title="Remove from gallery"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* EXPENSE LEDGER DETAILS */}
        <div id="expense-ledger-card" className="bg-white rounded-3xl p-5 shadow-xs border border-stone-150 space-y-4">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" /> Kitty Expense Tracker
            </h3>
            <span className="text-[11px] bg-emerald-50 text-emerald-800 font-black font-mono px-2.5 py-0.5 rounded-full">
              Spent: ${totalExpense.toFixed(2)}
            </span>
          </div>

          <div className="space-y-2">
            {expenses.length === 0 ? (
              <p className="text-stone-400 text-xs italic text-center py-2">No expenses documented.</p>
            ) : (
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {[...expenses].reverse().slice(0, 5).map((exp) => (
                  <div key={exp.id} className="flex justify-between items-center bg-stone-50 px-3 py-2 rounded-xl text-xs border border-stone-100">
                    <div className="min-w-0 mr-2">
                      <span className="text-[8px] uppercase font-black tracking-wide text-stone-450 block">{exp.category}</span>
                      <span className="font-semibold text-stone-800 truncate block text-[11px]">{exp.description}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold font-mono shrink-0">
                      <span className="text-stone-750">${exp.amount.toFixed(2)}</span>
                      <button
                        type="button"
                        onClick={() => onDeleteExpense(exp.id)}
                        className="p-1 text-stone-300 hover:text-red-500 transition-all rounded-lg"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick inline expense manual add form */}
          <form onSubmit={handleLocalExpenseAdd} className="bg-stone-50 p-3.5 rounded-2xl border border-stone-200/50 space-y-2.5">
            <span className="text-[10px] font-bold text-stone-550 uppercase tracking-widest block">Quick Log Expense</span>
            
            <div className="grid grid-cols-2 gap-2">
              <input
                id="expense-desc-input"
                type="text"
                required
                placeholder="Product/Service description"
                value={expDesc}
                onChange={(e) => setExpDesc(e.target.value)}
                className="p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none"
              />
              <div className="flex gap-1.5">
                <input
                  id="expense-amt-input"
                  type="number"
                  step="0.01"
                  required
                  placeholder="Price e.g. 15.50"
                  value={expAmt}
                  onChange={(e) => setExpAmt(e.target.value)}
                  className="p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none flex-1 min-w-0"
                />
                <button type="submit" className="px-3 bg-emerald-500 text-white font-bold rounded-lg">+</button>
              </div>
            </div>

            <div className="flex gap-2">
              {(["Food", "Toys", "Litter", "Medical", "Grooming", "Other"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setExpCat(cat)}
                  className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase transition-all ${
                    expCat === cat ? "bg-stone-900 text-white" : "bg-white text-stone-500 border border-stone-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
