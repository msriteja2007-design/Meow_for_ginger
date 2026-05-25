import { useState } from "react";
import { Utensils, Droplets, Save, HelpCircle, Check, Sparkles } from "lucide-react";
import { FeedingSchedule } from "../types";

interface FeedingPageProps {
  schedule: FeedingSchedule;
  onUpdate: (newSchedule: FeedingSchedule) => void;
}

export default function FeedingPage({ schedule, onUpdate }: FeedingPageProps) {
  const [morningType, setMorningType] = useState(schedule.morning.type);
  const [morningQty, setMorningQty] = useState(schedule.morning.quantity);
  const [morningNotes, setMorningNotes] = useState(schedule.morning.notes);

  const [afternoonType, setAfternoonType] = useState(schedule.afternoon.type);
  const [afternoonQty, setAfternoonQty] = useState(schedule.afternoon.quantity);
  const [afternoonNotes, setAfternoonNotes] = useState(schedule.afternoon.notes);

  const [nightType, setNightType] = useState(schedule.night.type);
  const [nightQty, setNightQty] = useState(schedule.night.quantity);
  const [nightNotes, setNightNotes] = useState(schedule.night.notes);

  const [treatsType, setTreatsType] = useState(schedule.treats.type);
  const [treatsQty, setTreatsQty] = useState(schedule.treats.quantity);
  const [treatsNotes, setTreatsNotes] = useState(schedule.treats.notes);

  const [waterMins, setWaterMins] = useState(schedule.waterReminderMinutes);
  const [saving, setSaving] = useState(false);

  // Mark meals fed state locally just as standard interactive checkbox
  const [fedStatus, setFedStatus] = useState({
    morning: false,
    afternoon: false,
    night: false,
    treats: false
  });

  const handleSave = () => {
    setSaving(true);
    const updated: FeedingSchedule = {
      morning: { type: morningType, quantity: morningQty, notes: morningNotes },
      afternoon: { type: afternoonType, quantity: afternoonQty, notes: afternoonNotes },
      night: { type: nightType, quantity: nightQty, notes: nightNotes },
      treats: { type: treatsType, quantity: treatsQty, notes: treatsNotes },
      waterReminderMinutes: Number(waterMins)
    };
    onUpdate(updated);
    setTimeout(() => setSaving(false), 800);
  };

  const toggleFed = (meal: "morning" | "afternoon" | "night" | "treats") => {
    setFedStatus(prev => ({
      ...prev,
      [meal]: !prev[meal]
    }));
  };

  return (
    <div id="feeding-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4">
        <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
          <Utensils className="w-5.5 h-5.5 text-orange-500" /> Feeding Routines
        </h1>
        <p className="text-stone-450 text-xs mt-1">Manage nutrient measures, timings, and hydration thresholds</p>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* HYDRATION STATUS */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-stone-800 uppercase tracking-widest flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-sky-400" /> Hydration Reminder Level
            </h3>
            <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-full">
              Fountains active
            </span>
          </div>
          
          <p className="text-[11px] text-stone-500">
            Felines require rich, flowing liquids to avoid kidney crystal formation. Alert uploader frequency:
          </p>

          <div className="flex items-center gap-3">
            <select
              id="water-reminder-select"
              value={waterMins}
              onChange={(e) => setWaterMins(Number(e.target.value))}
              className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-sans outline-none focus:ring-2 focus:ring-orange-300 flex-1"
            >
              <option value={60}>Every Hour (High Activity)</option>
              <option value={120}>Every 2 Hours (Standard)</option>
              <option value={240}>Every 4 Hours (Mild Sleeper)</option>
              <option value={480}>Every 8 Hours (Passive)</option>
              <option value={0}>Deactivate alerts</option>
            </select>
          </div>
        </div>

        {/* FEEDING SCHEDULE CONTAINER */}
        <div className="space-y-4.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold uppercase text-stone-500 tracking-wider">Today's Meal Portions</h2>
            <span className="text-[10px] text-orange-600 font-sans font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Double tap to mark as fed
            </span>
          </div>

          {/* MORNING MEAL */}
          <div className={`bg-white rounded-3xl p-4.5 shadow-sm border ${fedStatus.morning ? 'border-emerald-250 bg-emerald-50/20' : 'border-stone-150'} transition-all`}>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-extrabold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                🌅 Morning Meal
              </span>
              <button
                type="button"
                onClick={() => toggleFed("morning")}
                className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${
                  fedStatus.morning ? 'bg-emerald-500 text-white border-emerald-500' : 'border-stone-300 hover:border-orange-400'
                }`}
              >
                <Check className="w-4.5 h-4.5" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-2.5 mb-2.5">
              <input
                id="morning-food-type"
                type="text"
                placeholder="Wet food brand/style"
                value={morningType}
                onChange={(e) => setMorningType(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
              <input
                id="morning-food-qty"
                type="text"
                placeholder="Quantity e.g. 50g"
                value={morningQty}
                onChange={(e) => setMorningQty(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
            </div>
            <input
              id="morning-food-notes"
              type="text"
              placeholder="Additional dry mix / taurine drops..."
              value={morningNotes}
              onChange={(e) => setMorningNotes(e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-150 rounded-xl text-[11px] placeholder:text-stone-400 focus:ring-2 focus:ring-orange-300 outline-none"
            />
          </div>

          {/* AFTERNOON MEAL */}
          <div className={`bg-white rounded-3xl p-4.5 shadow-sm border ${fedStatus.afternoon ? 'border-emerald-250 bg-emerald-50/20' : 'border-stone-150'} transition-all`}>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-extrabold text-orange-850 bg-orange-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                ☀️ Afternoon Meal
              </span>
              <button
                type="button"
                onClick={() => toggleFed("afternoon")}
                className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${
                  fedStatus.afternoon ? 'bg-emerald-500 text-white border-emerald-500' : 'border-stone-300 hover:border-orange-400'
                }`}
              >
                <Check className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-2.5">
              <input
                id="afternoon-food-type"
                type="text"
                placeholder="Dry food brand/style"
                value={afternoonType}
                onChange={(e) => setAfternoonType(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
              <input
                id="afternoon-food-qty"
                type="text"
                placeholder="Quantity e.g. 35g"
                value={afternoonQty}
                onChange={(e) => setAfternoonQty(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
            </div>
            <input
              id="afternoon-food-notes"
              type="text"
              placeholder="Keep bowl far away from water fountain..."
              value={afternoonNotes}
              onChange={(e) => setAfternoonNotes(e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-150 rounded-xl text-[11px] placeholder:text-stone-400 focus:ring-2 focus:ring-orange-300 outline-none"
            />
          </div>

          {/* NIGHT MEAL */}
          <div className={`bg-white rounded-3xl p-4.5 shadow-sm border ${fedStatus.night ? 'border-emerald-250 bg-emerald-50/20' : 'border-stone-150'} transition-all`}>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-extrabold text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                🌙 Night Meal
              </span>
              <button
                type="button"
                onClick={() => toggleFed("night")}
                className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${
                  fedStatus.night ? 'bg-emerald-500 text-white border-emerald-500' : 'border-stone-300 hover:border-orange-400'
                }`}
              >
                <Check className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-2.5">
              <input
                id="night-food-type"
                type="text"
                placeholder="Wet premium recipe"
                value={nightType}
                onChange={(e) => setNightType(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
              <input
                id="night-food-qty"
                type="text"
                placeholder="Quantity e.g. 60g"
                value={nightQty}
                onChange={(e) => setNightQty(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
            </div>
            <input
              id="night-food-notes"
              type="text"
              placeholder="Add fresh warm water to gravy for aroma..."
              value={nightNotes}
              onChange={(e) => setNightNotes(e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-150 rounded-xl text-[11px] placeholder:text-stone-400 focus:ring-2 focus:ring-orange-300 outline-none"
            />
          </div>

          {/* TREATS */}
          <div className={`bg-white rounded-3xl p-4.5 shadow-sm border ${fedStatus.treats ? 'border-emerald-250 bg-emerald-50/20' : 'border-stone-150'} transition-all`}>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-extrabold text-rose-800 bg-rose-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                🍭 Treats & Snacks
              </span>
              <button
                type="button"
                onClick={() => toggleFed("treats")}
                className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${
                  fedStatus.treats ? 'bg-emerald-500 text-white border-emerald-500' : 'border-stone-300 hover:border-orange-400'
                }`}
              >
                <Check className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-2.5">
              <input
                id="treats-food-type"
                type="text"
                placeholder="Liquid freeze dried / cat grass"
                value={treatsType}
                onChange={(e) => setTreatsType(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
              <input
                id="treats-food-qty"
                type="text"
                placeholder="e.g. 1 Tube"
                value={treatsQty}
                onChange={(e) => setTreatsQty(e.target.value)}
                className="p-2 bg-stone-50 border border-stone-150 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
              />
            </div>
            <input
              id="treats-food-notes"
              type="text"
              placeholder="Give only on good toilet behaviors..."
              value={treatsNotes}
              onChange={(e) => setTreatsNotes(e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-150 rounded-xl text-[11px] placeholder:text-stone-400 focus:ring-2 focus:ring-orange-300 outline-none"
            />
          </div>
        </div>

        {/* ACTION / SAVE MODULE */}
        <button
          id="btn-save-feeding"
          onClick={handleSave}
          className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Storing configurations..." : "Save Routine Specifications"}</span>
        </button>
      </div>
    </div>
  );
}
