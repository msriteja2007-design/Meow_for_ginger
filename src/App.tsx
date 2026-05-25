import { useState, useEffect } from "react";
import { Cat, Utensils, Bell, Activity, MessageSquare } from "lucide-react";

// Import custom page components
import WelcomeScreen from "./components/WelcomeScreen";
import AuthScreen from "./components/AuthScreen";
import ProfileSetup from "./components/ProfileSetup";
import Dashboard from "./components/Dashboard";
import FeedingPage from "./components/FeedingPage";
import RemindersPage from "./components/RemindersPage";
import DiaryPage from "./components/DiaryPage";
import HealthPage from "./components/HealthPage";
import FactsPage from "./components/FactsPage";
import VideosPage from "./components/VideosPage";
import StorePage from "./components/StorePage";
import ChatBot from "./components/ChatBot";
import FinancesPage from "./components/FinancesPage";
import GalleryPage from "./components/GalleryPage";

// Interfaces import
import { CatProfile, CatReminder, ExpenseRecord, DiaryEntry, VaccinationRecord, DewormingRecord, MedicineRecord, VetVisit, WeightRecord } from "./types";

// COZY SAMPLE DATA PRE-SEEDS
const SEED_PROFILE: CatProfile = {
  ownerName: "Clara Cooper",
  catName: "Luna",
  breed: "Orange Tabby",
  age: "1 Year",
  gender: "Female",
  photoUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=300",
  favoriteFood: "PurrPerfect Wild Salmon",
  foodAllergies: "Grains & Corn fillers",
  healthNotes: "Extremely affectionate, responsive to name 'Luna'. Loves box toys.",
  vaccinationStatus: "Up to Date",
  neuteredStatus: "Neutered/Spayed",
  birthday: "2025-06-25"
};

const SEED_REMINDERS: CatReminder[] = [
  { id: "rem_1", type: "Feeding", frequency: "Daily", time: "08:00", active: true, notes: "Morning Wet food Salmon bowl (50g)" },
  { id: "rem_2", type: "Water change", frequency: "Daily", time: "09:00", active: true, notes: "Wash and refill fountains with filtered water" },
  { id: "rem_3", type: "Litter cleaning", frequency: "Daily", time: "19:00", active: true, notes: "Scoop and wipe blue sanitizing tray" },
  { id: "rem_4", type: "Flea/tick check", frequency: "Monthly", time: "10:30", active: true, notes: "Check hair roots near collar line" },
];

const SEED_EXPENSES: ExpenseRecord[] = [
  { id: "exp_1", date: "2026-05-10", category: "Food", description: "Royal Canin Vet Gravy (Multi)", amount: 32.50 },
  { id: "exp_2", date: "2026-05-18", category: "Medical", description: "Dr. Rachel Sterling General booster FVRCP", amount: 65.00 },
  { id: "exp_3", date: "2026-05-22", category: "Toys", description: "Feather wand automatic teaser", amount: 12.99 }
];

const SEED_DIARY: DiaryEntry[] = [
  {
    id: "diary_1",
    date: "2026-05-23",
    behavior: "Luna spent two hours batting her feather wand in circles, then curled into my lap and took a deep nap. Purred continuously.",
    mood: "playful",
    foodEaten: "Taurine gravy mix with wet salmon pack",
    toiletNotes: "Perfect firm stools, normal yellow hydration pee",
    sicknessNotes: "Completely healthy - crystal raw eyes, wet black nose."
  },
  {
    id: "diary_2",
    date: "2026-05-24",
    behavior: "Slept hidden deep under the bedroom thick blankets all morning, likely due to rain. Welcomed cuddles when dinner came.",
    mood: "cuddly",
    foodEaten: "Freeze dried dry chicken pellets",
    toiletNotes: "Clean litter behaviors, no accidents",
    sicknessNotes: "Healthy, alert and cozy."
  }
];

const SEED_VACCINES: VaccinationRecord[] = [
  { id: "v_fvrcp", name: "FVRCP Tricat Triple Dose", date: "2026-02-15", nextDue: "2027-02-15", completed: true },
  { id: "v_rabies", name: "Rabies Defensor-3 Dose", date: "2026-03-20", nextDue: "2027-03-20", completed: true },
  { id: "v_feLV", name: "FeLV Leukemia Shield", date: "2025-11-10", nextDue: "2026-11-10", completed: true },
];

const SEED_DEWORMINGS: DewormingRecord[] = [
  { id: "dew_1", name: "Milbemax Feline Wormer Tablet", date: "2026-04-10", completed: true },
  { id: "dew_2", name: "Broadline Spot-On applicator", date: "2026-05-20", completed: true },
];

const SEED_MEDICINES: MedicineRecord[] = [
  { id: "med_1", name: "Terramycin Eye Gel", dose: "Tiny dab twice daily", schedule: "Keep for 5 more days.", active: true }
];

const SEED_VET_VISITS: VetVisit[] = [
  { id: "vet_1", date: "2026-03-20", reason: "Annual physical booster & rabies dose", clinic: "PurrCare Clinic", notes: "Clear chest, soft coats, ears slightly dirty but cleared with wash." }
];

const SEED_WEIGHTS: WeightRecord[] = [
  { id: "wt_1", date: "2026-03-20", weightKg: 4.10 },
  { id: "wt_2", date: "2026-04-20", weightKg: 4.25 },
  { id: "wt_3", date: "2026-05-24", weightKg: 4.35 }
];

export default function App() {
  // Navigation Screens: "welcome" | "auth" | "profile_setup" | "main"
  const [appScreen, setAppScreen] = useState<"welcome" | "auth" | "profile_setup" | "main">(() => {
    const savedScreen = localStorage.getItem("meowmate_screenState");
    if (savedScreen) return savedScreen as any;
    
    // Default to 'welcome', but check if profile already exists to bypass setup
    const savedProf = localStorage.getItem("meowmate_profile");
    if (savedProf) {
      return "main";
    }
    return "welcome";
  });

  // Current subtab in appScreen === "main"
  // Values: "dashboard" | "feeding" | "reminders" | "diary" | "health" | "facts" | "videos" | "store" | "chat"
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // User auth state simulation
  const [authEmail, setAuthEmail] = useState<string | null>(() => {
    return localStorage.getItem("meowmate_userEmail");
  });

  // Cat Profile State
  const [profile, setProfile] = useState<CatProfile>(() => {
    const saved = localStorage.getItem("meowmate_profile");
    return saved ? JSON.parse(saved) : SEED_PROFILE;
  });

  // Reminders List State
  const [reminders, setReminders] = useState<CatReminder[]>(() => {
    const saved = localStorage.getItem("meowmate_reminders");
    return saved ? JSON.parse(saved) : SEED_REMINDERS;
  });

  // Expenses State
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(() => {
    const saved = localStorage.getItem("meowmate_expenses");
    return saved ? JSON.parse(saved) : SEED_EXPENSES;
  });

  // Diary Logs State
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem("meowmate_diary");
    return saved ? JSON.parse(saved) : SEED_DIARY;
  });

  // Vaccine checklist
  const [vaccines, setVaccines] = useState<VaccinationRecord[]>(() => {
    const saved = localStorage.getItem("meowmate_vaccines");
    return saved ? JSON.parse(saved) : SEED_VACCINES;
  });

  // Deworming records
  const [dewormings, setDewormings] = useState<DewormingRecord[]>(() => {
    const saved = localStorage.getItem("meowmate_dewormings");
    return saved ? JSON.parse(saved) : SEED_DEWORMINGS;
  });

  // Medicines
  const [medicines, setMedicines] = useState<MedicineRecord[]>(() => {
    const saved = localStorage.getItem("meowmate_medicines");
    return saved ? JSON.parse(saved) : SEED_MEDICINES;
  });

  // Vet visits
  const [vetVisits, setVetVisits] = useState<VetVisit[]>(() => {
    const saved = localStorage.getItem("meowmate_vetVisits");
    return saved ? JSON.parse(saved) : SEED_VET_VISITS;
  });

  // Weights ledger
  const [weights, setWeights] = useState<WeightRecord[]>(() => {
    const saved = localStorage.getItem("meowmate_weights");
    return saved ? JSON.parse(saved) : SEED_WEIGHTS;
  });

  // Feeding Schedule
  const [feedingSchedule, setFeedingSchedule] = useState(() => {
    const saved = localStorage.getItem("meowmate_feedingSchedule");
    return saved ? JSON.parse(saved) : {
      morning: { type: "Salmon Wet Mix", quantity: "50g", notes: "Sprinkle taurine drops" },
      afternoon: { type: "Royal Canin Dry Kibble", quantity: "35g", notes: "Far away from fountains" },
      night: { type: "Premium tuna gravy slice", quantity: "60g", notes: "Add warm water to broth" },
      treats: { type: "Churu liquid tubes", quantity: "1 tube", notes: "Give when cuddly" },
      waterReminderMinutes: 120
    };
  });

  // SYNCHRONIZED STORAGE PERSISTENCE
  useEffect(() => {
    localStorage.setItem("meowmate_screenState", appScreen);
  }, [appScreen]);

  useEffect(() => {
    localStorage.setItem("meowmate_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("meowmate_reminders", JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem("meowmate_expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("meowmate_diary", JSON.stringify(diaryEntries));
  }, [diaryEntries]);

  useEffect(() => {
    localStorage.setItem("meowmate_vaccines", JSON.stringify(vaccines));
  }, [vaccines]);

  useEffect(() => {
    localStorage.setItem("meowmate_dewormings", JSON.stringify(dewormings));
  }, [dewormings]);

  useEffect(() => {
    localStorage.setItem("meowmate_medicines", JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem("meowmate_vetVisits", JSON.stringify(vetVisits));
  }, [vetVisits]);

  useEffect(() => {
    localStorage.setItem("meowmate_weights", JSON.stringify(weights));
  }, [weights]);

  useEffect(() => {
    localStorage.setItem("meowmate_feedingSchedule", JSON.stringify(feedingSchedule));
  }, [feedingSchedule]);

  // ACTION OPERATIONS

  const handleLoginSuccess = (session: { email: string; isRegistered: boolean }) => {
    const email = session.email;
    setAuthEmail(email);
    localStorage.setItem("meowmate_userEmail", email);
    
    // Check if they need profile creation
    const savedProf = localStorage.getItem("meowmate_profile");
    if (savedProf) {
      setAppScreen("main");
    } else {
      setAppScreen("profile_setup");
    }
  };

  const handleProfileSave = (newProfile: CatProfile) => {
    setProfile(newProfile);
    setAppScreen("main");
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    setAuthEmail(null);
    localStorage.removeItem("meowmate_userEmail");
    localStorage.removeItem("meowmate_profile");
    localStorage.removeItem("meowmate_reminders");
    localStorage.removeItem("meowmate_expenses");
    localStorage.removeItem("meowmate_diary");
    localStorage.removeItem("meowmate_weights");
    localStorage.removeItem("meowmate_vaccines");
    localStorage.removeItem("meowmate_dewormings");

    // Revert States
    setProfile(SEED_PROFILE);
    setReminders(SEED_REMINDERS);
    setExpenses(SEED_EXPENSES);
    setDiaryEntries(SEED_DIARY);
    setVaccines(SEED_VACCINES);
    setDewormings(SEED_DEWORMINGS);
    setMedicines(SEED_MEDICINES);
    setVetVisits(SEED_VET_VISITS);
    setWeights(SEED_WEIGHTS);

    setAppScreen("welcome");
  };

  // Nav actions wrapper
  const navigateToTab = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="meowmate-react-root" className="min-h-screen bg-stone-100 font-sans antialiased text-stone-850 flex flex-col justify-between max-w-lg mx-auto shadow-2xl relative overflow-x-hidden border-x border-stone-200">
      
      {/* RENDER BODY FOR CHOSEN SCREEN */}
      <main className="flex-1 w-full bg-stone-50">
        
        {appScreen === "welcome" && (
          <WelcomeScreen
            onNavigate={(screen) => setAppScreen("auth")}
          />
        )}

        {appScreen === "auth" && (
          <AuthScreen
            initialScreen="login"
            onAuthSuccess={handleLoginSuccess}
            onBack={() => setAppScreen("welcome")}
          />
        )}

        {appScreen === "profile_setup" && (
          <ProfileSetup
            initialProfile={profile}
            onSave={handleProfileSave}
            onCancel={() => profile.catName ? setAppScreen("main") : setAppScreen("welcome")}
          />
        )}

        {appScreen === "main" && (
          <div className="flex flex-col min-h-screen">
            {/* Navigational Container Page router */}
            <div className="flex-1">
              {activeTab === "dashboard" && (
                <Dashboard
                  profile={profile}
                  reminders={reminders}
                  expenses={expenses}
                  entries={diaryEntries}
                  onNavigate={navigateToTab}
                  onEditProfile={() => setAppScreen("profile_setup")}
                  onAddExpense={(rec) => setExpenses(prev => [...prev, rec])}
                  onDeleteExpense={(id) => setExpenses(prev => prev.filter(e => e.id !== id))}
                  onLogout={handleLogout}
                />
              )}

              {activeTab === "feeding" && (
                <FeedingPage
                  schedule={feedingSchedule}
                  onUpdate={setFeedingSchedule}
                />
              )}

              {activeTab === "reminders" && (
                <RemindersPage
                  reminders={reminders}
                  onAdd={(rem) => setReminders(prev => [...prev, rem])}
                  onToggle={(id) => setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r))}
                  onDelete={(id) => setReminders(prev => prev.filter(r => r.id !== id))}
                />
              )}

              {activeTab === "diary" && (
                <DiaryPage
                  entries={diaryEntries}
                  onAddEntry={(entry) => setDiaryEntries(prev => [...prev, entry])}
                  onDeleteEntry={(id) => setDiaryEntries(prev => prev.filter(e => e.id !== id))}
                />
              )}

              {activeTab === "health" && (
                <HealthPage
                  vaccines={vaccines}
                  onToggleVaccine={(id) => setVaccines(prev => prev.map(v => v.id === id ? { ...v, completed: !v.completed } : v))}
                  onAddVaccine={(rec) => setVaccines(prev => [...prev, rec])}
                  dewormings={dewormings}
                  onToggleDeworming={(id) => setDewormings(prev => prev.map(d => d.id === id ? { ...d, completed: !d.completed } : d))}
                  onAddDeworming={(rec) => setDewormings(prev => [...prev, rec])}
                  medicines={medicines}
                  onAddMedicine={(rec) => setMedicines(prev => [...prev, rec])}
                  onToggleMedicine={(id) => setMedicines(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m))}
                  vetVisits={vetVisits}
                  onAddVetVisit={(rec) => setVetVisits(prev => [...prev, rec])}
                  weights={weights}
                  onAddWeight={(rec) => setWeights(prev => [...prev, rec])}
                />
              )}

              {activeTab === "facts" && <FactsPage />}

              {activeTab === "videos" && <VideosPage />}

              {activeTab === "store" && (
                <StorePage
                  onLogExpense={(rec) => setExpenses(prev => [...prev, rec])}
                />
              )}

              {activeTab === "finances" && (
                <FinancesPage
                  expenses={expenses}
                  onAddExpense={(rec) => setExpenses(prev => [...prev, rec])}
                  onDeleteExpense={(id) => setExpenses(prev => prev.filter(e => e.id !== id))}
                  onBack={() => navigateToTab("dashboard")}
                />
              )}

              {activeTab === "gallery" && (
                <GalleryPage
                  profilePic={profile.photoUrl}
                  onUpdateProfilePic={(url) => setProfile(prev => ({ ...prev, photoUrl: url }))}
                  catName={profile.catName}
                  onBack={() => navigateToTab("dashboard")}
                />
              )}

              {activeTab === "chat" && (
                <div className="p-4 bg-stone-50 min-h-screen pb-24 font-sans">
                  <div className="bg-white border border-stone-200 text-stone-850 p-5 rounded-3xl shadow-xs mb-4">
                    <h2 className="text-xl font-bold font-sans flex items-center gap-1.5 text-stone-900">
                      <MessageSquare className="w-5 h-5 text-orange-500" /> Chatbot Assistant
                    </h2>
                    <p className="text-stone-450 text-[11px] mt-1">Ask any clinical question regarding hydration limits, breed diets or litterbox stress triggers!</p>
                  </div>
                  <ChatBot />
                </div>
              )}
            </div>

            {/* PAW BAR: THE BEAUTIFUL FLOATING BOTTOM NAVIGATION BAR */}
            <nav id="paw-bar" className="fixed bottom-0 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-4 py-3.5 flex justify-between items-center w-full max-w-lg z-50 rounded-t-3xl shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
              {[
                { label: "Home", tab: "dashboard", icon: <Cat className="w-5 h-5 shrink-0" /> },
                { label: "Feed", tab: "feeding", icon: <Utensils className="w-5 h-5 shrink-0" /> },
                { label: "Alerts", tab: "reminders", icon: <Bell className="w-5 h-5 shrink-0" /> },
                { label: "Portal", tab: "health", icon: <Activity className="w-5 h-5 shrink-0" /> },
                { label: "Ask AI", tab: "chat", icon: <MessageSquare className="w-5 h-5 shrink-0" /> }
              ].map((item) => {
                const isSelected = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    id={`pawbar-btn-${item.tab}`}
                    onClick={() => navigateToTab(item.tab)}
                    className={`flex flex-col items-center gap-1 transition-all flex-1 py-1 ${
                      isSelected
                        ? "text-orange-500 scale-105 font-extrabold"
                        : "text-stone-400 hover:text-stone-700 font-semibold"
                    }`}
                  >
                    <div className={`p-1 rounded-xl transition-all ${isSelected ? "bg-orange-50 text-orange-500" : ""}`}>
                      {item.icon}
                    </div>
                    <span className="text-[10px] tracking-tight">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </main>
    </div>
  );
}
