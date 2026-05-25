import React, { useState } from "react";
import { BookMarked, Calendar, Smile, ShieldAlert, Sparkles, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { DiaryEntry, CatMood } from "../types";

interface DiaryPageProps {
  entries: DiaryEntry[];
  onAddEntry: (entry: DiaryEntry) => void;
  onDeleteEntry: (id: string) => void;
}

const MOODS: { val: CatMood; label: string; emoji: string; color: string }[] = [
  { val: "playful", label: "Playful", emoji: "⚡", color: "bg-amber-150 text-amber-800 border-amber-300" },
  { val: "sleepy", label: "Sleepy", emoji: "💤", color: "bg-blue-150 text-blue-800 border-blue-200" },
  { val: "angry", label: "Grumpy", emoji: "😾", color: "bg-red-150 text-red-800 border-red-200" },
  { val: "cuddly", label: "Cuddly", emoji: "🥰", color: "bg-rose-150 text-rose-800 border-rose-200" },
  { val: "sick", label: "Sick", emoji: "🤒", color: "bg-teal-150 text-teal-800 border-teal-200" },
  { val: "active", label: "Active", emoji: "🏃‍♂️", color: "bg-emerald-150 text-emerald-800 border-emerald-250" }
];

export default function DiaryPage({ entries, onAddEntry, onDeleteEntry }: DiaryPageProps) {
  // Get current date string formatted as YYYY-MM-DD
  const getTodayStr = () => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  };

  const [date, setDate] = useState(getTodayStr());
  const [behavior, setBehavior] = useState("");
  const [mood, setMood] = useState<CatMood>("playful");
  const [foodEaten, setFoodEaten] = useState("");
  const [toiletNotes, setToiletNotes] = useState("");
  const [sicknessNotes, setSicknessNotes] = useState("");
  const [localPhoto, setLocalPhoto] = useState("");
  const [isLogging, setIsLogging] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmitEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!behavior) {
      alert("Please outline what your cat did today.");
      return;
    }

    const newLog: DiaryEntry = {
      id: "diary_" + Date.now(),
      date,
      behavior: behavior.trim(),
      mood,
      foodEaten: foodEaten.trim() || "Wiskas dry mix",
      toiletNotes: toiletNotes.trim() || "Clean normal poop and pee.",
      sicknessNotes: sicknessNotes.trim() || "Healthy, no sneezing or coughing.",
      photoUrl: localPhoto || undefined
    };

    onAddEntry(newLog);
    
    // reset form fields
    setBehavior("");
    setMood("playful");
    setFoodEaten("");
    setToiletNotes("");
    setSicknessNotes("");
    setLocalPhoto("");
    setIsLogging(false);

    setToast("🐾 Diary entry saved successfully!");
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div id="diary-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Toast alert */}
      {toast && (
        <div id="diary-toast" className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white text-xs px-4 py-3 rounded-full shadow-md flex items-center gap-1.5 font-bold border border-stone-700 animate-slide-in">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Page header */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
            <BookMarked className="w-5.5 h-5.5 text-orange-500" /> Feline Daily Diary
          </h1>
          <p className="text-stone-450 text-xs mt-1">Record behaviors, mood indexes, and digestions</p>
        </div>
        <button
          id="btn-trigger-diary-add"
          onClick={() => setIsLogging(!isLogging)}
          className="p-2.5 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-500 rounded-2xl active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* DAILY ENTRY FORM ACCORDION */}
        {isLogging && (
          <form onSubmit={handleSubmitEntry} className="bg-white rounded-3xl p-5 shadow-sm border border-orange-200 space-y-4 animate-fade-in" id="form-diary-create">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-xs font-bold text-stone-800 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Log Cat Health Parameters
              </h3>
              <button
                type="button"
                onClick={() => setIsLogging(false)}
                className="text-stone-400 text-xs hover:text-stone-600 font-sans font-bold"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Select Date</label>
                <div className="relative">
                  <Calendar className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-stone-400" />
                  <input
                    id="diary-date-input"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-7.5 pr-2 py-2 bg-stone-50 border border-stone-250 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Add Image URL (Optional)</label>
                <input
                  id="diary-image-url"
                  type="text"
                  placeholder="e.g. Image URL link"
                  value={localPhoto}
                  onChange={(e) => setLocalPhoto(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-250 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
            </div>

            {/* MOOOD BUTTON SELECTOR */}
            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">Kitty Mood Index</label>
              <div className="grid grid-cols-3 gap-1.5">
                {MOODS.map((m) => (
                  <button
                    key={m.val}
                    type="button"
                    onClick={() => setMood(m.val)}
                    className={`p-2 rounded-xl text-center border text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${
                      mood === m.val
                        ? "bg-orange-500 text-white border-orange-500 scale-102 font-extrabold shadow-sm"
                        : "bg-stone-50 text-stone-600 hover:bg-stone-100 border-stone-200"
                    }`}
                  >
                    <span>{m.emoji}</span>
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* BEHAVIORS RECORD */}
            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">What did your cat do today?</label>
              <textarea
                id="diary-behavior-textarea"
                rows={2}
                required
                placeholder="e.g. Scratched her post, chased a moth, sat and purred on my lap for two hours."
                value={behavior}
                onChange={(e) => setBehavior(e.target.value)}
                className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300 resize-none"
              />
            </div>

            {/* ADDITIONAL TRASH OR PHYSICAL RECORD BOXES */}
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Food Consumed</label>
                <input
                  id="diary-food-eaten"
                  type="text"
                  placeholder="e.g. Salmon wet pack"
                  value={foodEaten}
                  onChange={(e) => setFoodEaten(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Digestion (Pee/Poop)</label>
                <input
                  id="diary-toilet-notes"
                  type="text"
                  placeholder="e.g. Firm yellow stool"
                  value={toiletNotes}
                  onChange={(e) => setToiletNotes(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">Sickness Indicators (Vomit/Sneeze)</label>
              <input
                id="diary-sickness-notes"
                type="text"
                placeholder="e.g. Sneezed once / Dry nose / No symptoms"
                value={sicknessNotes}
                onChange={(e) => setSicknessNotes(e.target.value)}
                className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>

            <button
              id="btn-diary-submit"
              type="submit"
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-md"
            >
              <BookMarked className="w-4 h-4" />
              <span>Seal Today's Diary Page</span>
            </button>
          </form>
        )}

        {/* DIARY LOG list DISPLAY */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase text-stone-500 tracking-wider">Diary Archive ({entries.length})</h2>

          {entries.length === 0 ? (
            <div className="bg-orange-50/20 rounded-3xl p-10 border border-dashed border-orange-200 text-center flex flex-col items-center">
              <BookMarked className="w-10 h-10 text-orange-400 mb-2.5" />
              <p className="text-xs font-bold text-stone-700">The Diary is currently clear.</p>
              <p className="text-[10px] text-stone-550 mt-1 max-w-xs leading-relaxed">
                Record moods, meal consumption habits, and health symptoms daily to build deep charts!
              </p>
            </div>
          ) : (
            [...entries].sort((a,b) => b.date.localeCompare(a.date)).map((item) => {
              const matchedMood = MOODS.find(m => m.val === item.mood) || MOODS[0];
              return (
                <div key={item.id} className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-3.5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-1.5 w-16 bg-gradient-to-l from-orange-400 to-transparent"></div>
                  
                  {/* Top line with Date and Mood Badge */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-stone-800 bg-stone-100 px-2.5 py-1 rounded-full flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-orange-500" />
                        {item.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full border ${matchedMood.color}`}>
                        {matchedMood.emoji} {matchedMood.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(item.id)}
                        className="p-1 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Core story text */}
                  <div>
                    <h4 className="text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-1">What Done:</h4>
                    <p className="text-xs text-stone-800 leading-relaxed font-semibold italic">“{item.behavior}”</p>
                  </div>

                  {/* Grid of nutrition and digestion metrics */}
                  <div className="grid grid-cols-2 gap-3.5 pt-2 border-t border-dashed border-stone-150">
                    <div>
                      <span className="block text-[9px] font-extrabold text-amber-800 uppercase tracking-wide">Food Log:</span>
                      <span className="text-[11px] text-stone-600 font-medium">{item.foodEaten}</span>
                    </div>

                    <div>
                      <span className="block text-[9px] font-extrabold text-sky-800 uppercase tracking-wide">Gl Stool/Toilet:</span>
                      <span className="text-[11px] text-stone-600 font-medium">{item.toiletNotes}</span>
                    </div>
                  </div>

                  {/* Sickness note alerts */}
                  {item.sicknessNotes && (
                    <div className="bg-red-50/40 p-2.5 rounded-xl border border-red-50 text-[10px] text-stone-750 flex items-start gap-1.5 mt-2">
                      <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-extrabold">Medical Log:</strong> {item.sicknessNotes}
                      </div>
                    </div>
                  )}

                  {/* Photo attachments */}
                  {item.photoUrl && (
                    <div className="mt-3 overflow-hidden rounded-2xl border border-stone-100 shadow-sm max-h-48">
                      <img src={item.photoUrl} alt="Attached Diary Media" className="w-full object-cover" />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
