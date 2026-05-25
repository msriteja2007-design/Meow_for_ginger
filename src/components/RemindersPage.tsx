import React, { useState } from "react";
import { Bell, Clock, Plus, Trash2, Check, AlertCircle, Sparkles } from "lucide-react";
import { CatReminder, ReminderType } from "../types";

interface RemindersPageProps {
  reminders: CatReminder[];
  onAdd: (reminder: CatReminder) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const REMINDER_TYPES: ReminderType[] = [
  "Feeding",
  "Water change",
  "Litter cleaning",
  "Grooming",
  "Vet visit",
  "Vaccination",
  "Deworming",
  "Flea/tick check",
  "Medicine"
];

export default function RemindersPage({ reminders, onAdd, onToggle, onDelete }: RemindersPageProps) {
  const [type, setType] = useState<ReminderType>("Feeding");
  const [frequency, setFrequency] = useState<"Daily" | "Weekly" | "Monthly" | "Once">("Daily");
  const [time, setTime] = useState("08:00");
  const [notes, setNotes] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  // Quick notification simulation helper
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newRem: CatReminder = {
      id: "rem_" + Date.now(),
      type,
      frequency,
      time,
      active: true,
      notes: notes.trim() || `Regular ${type} schedule.`
    };
    onAdd(newRem);
    setNotes("");
    setIsAdding(false);

    // Simulate scheduling a notification request
    setToastMessage(`🐾 Success! Scheduled "${type}" notification at ${time} (${frequency})!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLocalToggle = (id: string) => {
    onToggle(id);
    const affected = reminders.find(r => r.id === id);
    if (affected) {
      setToastMessage(`🔔 "${affected.type}" alert is now ${!affected.active ? "Enabled" : "Muted"}.`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    }
  };

  return (
    <div id="reminders-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Toast banner for simulated local notifications */}
      {showToast && (
        <div id="reminder-toast" className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white text-xs px-4 py-3 rounded-full shadow-lg flex items-center gap-2 max-w-sm w-[90%] border border-stone-700 animate-slide-in">
          <Bell className="w-4 h-4 text-orange-400 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
            <Bell className="w-5.5 h-5.5 text-orange-500" /> Care Reminders
          </h1>
          <p className="text-stone-450 text-xs mt-1">Set alerts for flea checks, meds, litter, and vets</p>
        </div>
        <button
          id="btn-trigger-add-flow"
          onClick={() => setIsAdding(!isAdding)}
          className="p-2.5 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-500 rounded-2xl active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* ADD FORM ACCORDION */}
        {isAdding && (
          <form onSubmit={handleCreate} className="bg-white rounded-3xl p-5 shadow-sm border border-orange-200 space-y-3.5 animate-fade-in" id="form-reminder-add">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-xs font-bold text-stone-800 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" /> New Alert Schedule
              </h3>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-stone-400 text-xs hover:text-stone-600"
              >
                Cancel
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">Alert Category</label>
              <select
                id="reminder-type-select"
                value={type}
                onChange={(e) => setType(e.target.value as ReminderType)}
                className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-orange-300"
              >
                {REMINDER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    🐾 {t} Alert
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Frequency</label>
                <select
                  id="reminder-freq-select"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as any)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                >
                  <option value="Daily">Daily Routine</option>
                  <option value="Weekly">Weekly Alert</option>
                  <option value="Monthly">Monthly Check</option>
                  <option value="Once">Once Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Time Designation</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 w-3.5 h-3.5 text-stone-400" />
                  <input
                    id="reminder-time-input"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full pl-8 pr-2 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">Task Details</label>
              <input
                id="reminder-notes-input"
                type="text"
                placeholder="e.g. Put 2 drops of eye formula / Clean blue tray"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>

            <button
              id="btn-save-reminder"
              type="submit"
              className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <Bell className="w-4 h-4" />
              <span>Register Care Alert</span>
            </button>
          </form>
        )}

        {/* LIST OF REMINDERS */}
        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-xs font-bold uppercase text-stone-500 tracking-wider">Configured Schedules ({reminders.length})</h2>
            <span className="text-[10px] text-stone-400">Local notifications active</span>
          </div>

          {reminders.length === 0 ? (
            <div className="bg-amber-50/50 rounded-3xl p-8 border border-dashed border-amber-200 text-center flex flex-col items-center">
              <AlertCircle className="w-8 h-8 text-amber-500 mb-2" />
              <p className="text-xs font-semibold text-stone-700">No active reminders configured!</p>
              <p className="text-[10px] text-stone-500 mt-1 max-w-xs">Tap the "+" icon in the top right to enable push alert simulations for feeding, litter, or medicines.</p>
            </div>
          ) : (
            reminders.map((rem) => (
              <div
                key={rem.id}
                className={`bg-white rounded-3xl p-4 border transition-all flex items-center justify-between ${
                  rem.active ? "border-stone-150" : "border-stone-200 bg-stone-50/40 opacity-70"
                }`}
              >
                <div className="flex items-start gap-3 flex-1 min-w-0 mr-2">
                  <div className={`p-2 rounded-2xl shrink-0 ${
                    !rem.active ? "bg-stone-200 text-stone-400" : "bg-orange-50 text-orange-500"
                  }`}>
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-stone-850 truncate">{rem.type}</span>
                      <span className="text-[9px] bg-stone-100 text-stone-600 font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                        {rem.frequency}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5 text-stone-500">
                      <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="text-xs font-semibold">{rem.time}</span>
                    </div>
                    <p className="text-[11px] text-stone-500 truncate mt-1">{rem.notes}</p>
                  </div>
                </div>

                {/* SLIDER / STATUS ACTION & TRASH PANEL */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleLocalToggle(rem.id)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      rem.active ? "bg-orange-500" : "bg-stone-300"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        rem.active ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(rem.id)}
                    className="p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
