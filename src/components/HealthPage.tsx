import React, { useState } from "react";
import { Activity, ShieldAlert, Heart, Calendar, Plus, Trash2, Check, Scale, BookOpen, AlertTriangle } from "lucide-react";
import { VaccinationRecord, DewormingRecord, MedicineRecord, VetVisit, WeightRecord } from "../types";

interface HealthPageProps {
  vaccines: VaccinationRecord[];
  onToggleVaccine: (id: string) => void;
  onAddVaccine: (rec: VaccinationRecord) => void;

  dewormings: DewormingRecord[];
  onToggleDeworming: (id: string) => void;
  onAddDeworming: (rec: DewormingRecord) => void;

  medicines: MedicineRecord[];
  onAddMedicine: (rec: MedicineRecord) => void;
  onToggleMedicine: (id: string) => void;

  vetVisits: VetVisit[];
  onAddVetVisit: (rec: VetVisit) => void;

  weights: WeightRecord[];
  onAddWeight: (rec: WeightRecord) => void;
}

const EMERGENCY_RED_FLAGS = [
  { title: "Difficulty Breathing 🫁", desc: "Panting open-mouthed, rapid shallow belly breathing, pale or blue-tinged gums." },
  { title: "Male Cat Straining 🚽", desc: "Crying in litterbox, frequent squats returning empty. Extreme risk of urinary blockage (lethal in 24-48h)." },
  { title: "Complete Anorexia 🍲", desc: "Refusing all food and water for 24 hours. High risk of Hepatic Lipidosis (liver failure)." },
  { title: "Extreme Lethargy 💤", desc: "Lying limp, non-responsive to names, cold paws, unable to lift head or stand." },
  { title: "Vomiting or Diarrhea 🩸", desc: "Vomiting blood, or continuous vomiting more than 3 times in quick succession." }
];

export default function HealthPage({
  vaccines,
  onToggleVaccine,
  onAddVaccine,
  dewormings,
  onToggleDeworming,
  onAddDeworming,
  medicines,
  onAddMedicine,
  onToggleMedicine,
  vetVisits,
  onAddVetVisit,
  weights,
  onAddWeight
}: HealthPageProps) {
  const [activeTab, setActiveTab] = useState<"vaccines" | "medicines" | "vet" | "weight">("vaccines");

  // Local entry fields for modal drawers
  const [vacName, setVacName] = useState("");
  const [vacDate, setVacDate] = useState("");
  const [vacNext, setVacNext] = useState("");

  const [dewName, setDewName] = useState("");
  const [dewDate, setDewDate] = useState("");

  const [medName, setMedName] = useState("");
  const [medDose, setMedDose] = useState("");
  const [medSched, setMedSched] = useState("");

  const [vetDate, setVetDate] = useState("");
  const [vetReason, setVetReason] = useState("");
  const [vetClinic, setVetClinic] = useState("");
  const [vetNotes, setVetNotes] = useState("");

  const [weightKg, setWeightKg] = useState("");
  const [weightDate, setWeightDate] = useState("");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleAddVac = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vacName || !vacDate || !vacNext) return;
    onAddVaccine({
      id: "vac_" + Date.now(),
      name: vacName,
      date: vacDate,
      nextDue: vacNext,
      completed: true
    });
    setVacName(""); setVacDate(""); setVacNext("");
    triggerToast("💉 Registered Vaccination Dose!");
  };

  const handleAddDew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dewName || !dewDate) return;
    onAddDeworming({
      id: "dew_" + Date.now(),
      name: dewName,
      date: dewDate,
      completed: true
    });
    setDewName(""); setDewDate("");
    triggerToast("🐛 Dewormer Dose Recorded!");
  };

  const handleAddMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName || !medDose || !medSched) return;
    onAddMedicine({
      id: "med_" + Date.now(),
      name: medName,
      dose: medDose,
      schedule: medSched,
      active: true
    });
    setMedName(""); setMedDose(""); setMedSched("");
    triggerToast("💊 Added Prescription Record!");
  };

  const handleAddVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vetDate || !vetReason || !vetClinic) return;
    onAddVetVisit({
      id: "visit_" + Date.now(),
      date: vetDate,
      reason: vetReason,
      clinic: vetClinic,
      notes: vetNotes
    });
    setVetDate(""); setVetReason(""); setVetClinic(""); setVetNotes("");
    triggerToast("🩺 Saved Veterinary Log Entry!");
  };

  const handleAddWeightLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weightKg || !weightDate) return;
    onAddWeight({
      id: "wght_" + Date.now(),
      date: weightDate,
      weightKg: parseFloat(weightKg)
    });
    setWeightKg(""); setWeightDate("");
    triggerToast("⚖️ Recorded weight metrics!");
  };

  return (
    <div id="health-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white text-xs px-4 py-3 rounded-full shadow-lg font-bold animate-slide-in">
          {toastMessage}
        </div>
      )}

      {/* Header banner */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4">
        <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
          <Activity className="w-5.5 h-5.5 text-teal-500" /> Feline Health Portal
        </h1>
        <p className="text-stone-450 text-xs mt-1">Audit clinical visits, vaccine deadlines, and medication active cycles</p>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-5">
        {/* EMERGENCY CORNER CARD (CRITICAL USER COMFORT FEATURE) */}
        <div className="bg-red-500 text-white rounded-3xl p-5 shadow-md relative overflow-hidden">
          <div className="absolute right-[-10px] bottom-[-20px] opacity-15">
            <ShieldAlert className="w-32 h-32" />
          </div>
          <div className="flex items-center gap-2 mb-2 border-b border-white/20 pb-2">
            <ShieldAlert className="w-5 h-5 text-amber-300 animate-pulse shrink-0" />
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-amber-200">
              Emergency Feline Warning Signs
            </h2>
          </div>
          <p className="text-[11px] text-red-50 font-medium mb-3">
            Cats hide symptoms of severe illness. If Luna exhibits any of these, **rush to an emergency hospital immediately**:
          </p>

          <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin pr-1">
            {EMERGENCY_RED_FLAGS.map((flag, idx) => (
              <div key={idx} className="bg-white/10 p-2 rounded-xl text-[10px]">
                <strong className="block text-amber-200 font-extrabold">{flag.title}</strong>
                <span className="text-red-50 font-medium">{flag.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* TAB CONTROLLERS */}
        <div className="flex bg-stone-200/60 p-1 border rounded-3xl gap-1">
          {["vaccines", "medicines", "vet", "weight"].map((tab) => (
            <button
              key={tab}
              id={`tab-btn-${tab}`}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 py-2 text-[10px] font-extrabold capitalize rounded-2xl transition-all ${
                activeTab === tab ? "bg-white text-stone-850 shadow-sm" : "text-stone-500 hover:text-stone-850"
              }`}
            >
              {tab === "vet" ? "Vet Visits" : tab}
            </button>
          ))}
        </div>

        {/* SUBTAB RENDERING FLUIDS */}
        
        {/* VACCINATIONS & DEWORMINGS */}
        {activeTab === "vaccines" && (
          <div className="space-y-4">
            {/* Deworming Tracker Module */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
              <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                🐛 Deworming Logs
              </h3>
              
              <div className="space-y-2 max-h-36 overflow-y-auto">
                {dewormings.map((dew) => (
                  <div key={dew.id} className="flex justify-between items-center bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <div>
                      <h4 className="text-xs font-bold text-stone-800">{dew.name}</h4>
                      <p className="text-[10px] text-stone-400 font-medium font-mono">Dosed on: {dew.date}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleDeworming(dew.id)}
                      className={`p-1 rounded-lg ${
                        dew.completed ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "bg-stone-100 text-stone-400"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add deworming input trigger */}
              <form onSubmit={handleAddDew} className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100">
                <input
                  id="dewormer-name-input"
                  type="text"
                  required
                  placeholder="e.g. Milbemax pill"
                  value={dewName}
                  onChange={(e) => setDewName(e.target.value)}
                  className="p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs outline-none"
                />
                <div className="flex gap-1.5">
                  <input
                    id="dewormer-date-input"
                    type="date"
                    required
                    value={dewDate}
                    onChange={(e) => setDewDate(e.target.value)}
                    className="p-1.5 bg-stone-50 border border-stone-200 rounded-lg text-[10px] outline-none flex-1 min-w-0"
                  />
                  <button type="submit" className="px-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold transition-all">+</button>
                </div>
              </form>
            </div>

            {/* Core Vaccinations checklist */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
              <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                🛡️ Core Immunizations Checklist
              </h3>

              <div className="space-y-3">
                {vaccines.map((vac) => (
                  <div key={vac.id} className="flex justify-between items-start bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-sans font-extrabold text-stone-850 truncate">{vac.name}</h4>
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${
                          vac.completed ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                        }`}>
                          {vac.completed ? "Dose Completed" : "Needs Vaccine"}
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-400 mt-1">Given: <span className="font-mono text-stone-600 font-semibold">{vac.date}</span></p>
                      <p className="text-[10px] text-stone-400">Next Booster: <span className="font-mono text-orange-600 font-semibold">{vac.nextDue}</span></p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleVaccine(vac.id)}
                      className={`p-1.5 rounded-xl border transition-all ${
                        vac.completed 
                        ? "bg-emerald-500 text-white border-emerald-500" 
                        : "bg-white text-stone-300 border-stone-250 hover:border-orange-400"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Vaccine Trigger */}
              <form onSubmit={handleAddVac} className="bg-stone-50 p-3 rounded-2xl border border-stone-200/50 space-y-2.5">
                <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">Add Immunization Record</span>
                <input
                  id="vaccine-name-input"
                  type="text"
                  required
                  placeholder="e.g. Rabies (Defensor-3) / FVRCP"
                  value={vacName}
                  onChange={(e) => setVacName(e.target.value)}
                  className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none"
                />
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-stone-500 mb-0.5">Dose Date</label>
                    <input
                      id="vaccine-date-input"
                      type="date"
                      required
                      value={vacDate}
                      onChange={(e) => setVacDate(e.target.value)}
                      className="w-full p-1.5 bg-white border border-stone-200 rounded-lg text-[10px] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-stone-500 mb-0.5">Booster Due</label>
                    <input
                      id="vaccine-next-input"
                      type="date"
                      required
                      value={vacNext}
                      onChange={(e) => setVacNext(e.target.value)}
                      className="w-full p-1.5 bg-white border border-stone-200 rounded-lg text-[10px] outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-1.5 bg-teal-500 hover:bg-teal-600 text-white text-[10px] uppercase font-bold rounded-lg transition-all"
                >
                  Log Immunization Dose
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ACTIVE MEIDINCINE SCHEDULES */}
        {activeTab === "medicines" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
              <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                💊 Active Feline Medications
              </h3>

              {medicines.length === 0 ? (
                <p className="text-xs text-stone-400 italic text-center py-4">No active prescriptions currently registered.</p>
              ) : (
                <div className="space-y-2.5">
                  {medicines.map((med) => (
                    <div key={med.id} className="flex justify-between items-center bg-stone-50 p-3 rounded-2xl border border-stone-100">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-extrabold text-stone-850 truncate">{med.name}</h4>
                          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full ${
                            med.active ? "bg-amber-100 text-amber-800" : "bg-stone-200 text-stone-500"
                          }`}>
                            {med.active ? "Active Duty" : "Completed Course"}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-1">Dose: <strong className="font-extrabold text-stone-700">{med.dose}</strong></p>
                        <p className="text-[10px] text-stone-400">Timings: {med.schedule}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleMedicine(med.id)}
                        className={`px-3 py-1 text-[10px] font-bold rounded-xl transition-all ${
                          med.active ? "bg-amber-500/10 text-amber-800 hover:bg-amber-200/35" : "bg-stone-100 text-stone-450 hover:bg-stone-200/50"
                        }`}
                      >
                        {med.active ? "Pause" : "Resume"}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add prescription inputs */}
              <form onSubmit={handleAddMed} className="bg-stone-50 p-3 rounded-2xl border border-stone-200/50 space-y-2.5">
                <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">Add New Prescription</span>
                
                <input
                  id="med-name-input"
                  type="text"
                  required
                  placeholder="e.g. Prednisolone Steroid"
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    id="med-dose-input"
                    type="text"
                    required
                    placeholder="e.g. 1/2 Tablet (5mg)"
                    value={medDose}
                    onChange={(e) => setMedDose(e.target.value)}
                    className="p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none"
                  />
                  <input
                    id="med-schedule-input"
                    type="text"
                    required
                    placeholder="e.g. Twice daily (9am/9pm)"
                    value={medSched}
                    onChange={(e) => setMedSched(e.target.value)}
                    className="p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-1.5 bg-teal-500 text-white text-[10px] font-bold rounded-lg uppercase transition-all"
                >
                  Save Active Prescription
                </button>
              </form>
            </div>
          </div>
        )}

        {/* CLINICAL VISIT REOCRD DIARY */}
        {activeTab === "vet" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
              <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                🩺 Clinical diagnostic Visits
              </h3>

              {vetVisits.length === 0 ? (
                <p className="text-xs text-stone-400 italic text-center py-4">No vets history archived.</p>
              ) : (
                <div className="space-y-3">
                  {vetVisits.map((v) => (
                    <div key={v.id} className="bg-stone-50 p-3 rounded-2xl border border-stone-100 relative">
                      <div className="flex justify-between items-start mb-1.5">
                        <span className="text-[10px] bg-sky-50 text-sky-800 font-extrabold px-2 py-0.5 rounded-full font-mono">
                          {v.date}
                        </span>
                        <span className="text-[10px] text-stone-450 font-bold max-w-[120px] truncate">{v.clinic}</span>
                      </div>
                      <h4 className="text-xs font-extrabold text-stone-850">Reason: {v.reason}</h4>
                      <p className="text-[11px] text-stone-550 mt-1.5 italic">"Findings: {v.notes}"</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Vet Visit */}
              <form onSubmit={handleAddVisit} className="bg-stone-50 p-3 rounded-2xl border border-stone-200/50 space-y-2.5">
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">Log Veterinary Visit</span>
                
                <div className="grid grid-cols-2 gap-2">
                  <input
                    id="vet-date-input"
                    type="date"
                    required
                    value={vetDate}
                    onChange={(e) => setVetDate(e.target.value)}
                    className="p-1.5 bg-white border border-stone-200 rounded-lg text-[10px] outline-none"
                  />
                  <input
                    id="vet-clinic-input"
                    type="text"
                    required
                    placeholder="Clinic e.g. PurrCare Vet"
                    value={vetClinic}
                    onChange={(e) => setVetClinic(e.target.value)}
                    className="p-1.5 bg-white border border-stone-200 rounded-lg text-xs outline-none"
                  />
                </div>

                <input
                  id="vet-reason-input"
                  type="text"
                  required
                  placeholder="Reason e.g. Yearly booster shot / Ear checkup"
                  value={vetReason}
                  onChange={(e) => setVetReason(e.target.value)}
                  className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none"
                />

                <textarea
                  id="vet-notes-textarea"
                  rows={2}
                  placeholder="Doctor's findings: Clear teeth, slight tartar, weight optimal at 4.2kg."
                  value={vetNotes}
                  onChange={(e) => setVetNotes(e.target.value)}
                  className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs outline-none resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-1.5 bg-teal-500 text-white text-[10px] font-extrabold rounded-lg uppercase tracking-wider"
                >
                  Log Visit Data
                </button>
              </form>
            </div>
          </div>
        )}

        {/* WEIGHT TRACKER AND GRAPHICS LIST */}
        {activeTab === "weight" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-orange-500" /> Weight ledger metrics
                </h3>
                <span className="text-[10px] text-stone-400 font-medium">Goal: 4.2 - 4.5kg</span>
              </div>

              {/* List of points */}
              {weights.length === 0 ? (
                <p className="text-xs text-stone-400 italic text-center py-4">No weight stats saved.</p>
              ) : (
                <div className="space-y-2">
                  {/* Weight change estimation widget */}
                  <div className="bg-orange-50/40 p-3 rounded-2xl border border-orange-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-500 block uppercase font-bold">Latest weight</span>
                      <strong className="text-lg text-orange-600 font-extrabold font-mono">{weights[weights.length - 1]?.weightKg} kg</strong>
                    </div>
                    {weights.length >= 2 && (
                      <div className="text-right">
                        <span className="text-[10px] text-stone-500 block font-bold">Progress (delta)</span>
                        <span className="text-xs font-mono font-bold text-emerald-600">
                          {(weights[weights.length - 1].weightKg - weights[0].weightKg).toFixed(1)} kg delta
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 max-h-36 overflow-y-auto">
                    {[...weights].reverse().map((w) => (
                      <div key={w.id} className="flex justify-between items-center bg-stone-50 px-3 py-2 rounded-xl text-xs border border-stone-100">
                        <span className="font-mono font-semibold text-stone-600">{w.date}</span>
                        <strong className="font-mono text-stone-800 font-extrabold">{w.weightKg} kg</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add weight point */}
              <form onSubmit={handleAddWeightLog} className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100">
                <input
                  id="weight-kg-input"
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 4.3"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="p-2 bg-stone-50 border border-stone-200 rounded-lg text-sm outline-none"
                />
                <div className="flex gap-1.5">
                  <input
                    id="weight-date-input"
                    type="date"
                    required
                    value={weightDate}
                    onChange={(e) => setWeightDate(e.target.value)}
                    className="p-1.5 bg-stone-50 border border-stone-200 rounded-lg text-[10px] outline-none flex-1 min-w-0"
                  />
                  <button type="submit" className="px-2.5 bg-emerald-500 text-white font-bold rounded-lg">+</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
