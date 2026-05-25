import { useState } from "react";
import { BookOpen, Sparkles, Award, ShieldAlert, Heart, Info, ChevronRight, Search } from "lucide-react";
import { BREEDS_CATALOG, BreedData } from "../data/breeds";

export default function FactsPage() {
  const [selectedBreed, setSelectedBreed] = useState<BreedData | null>(BREEDS_CATALOG[0]);
  const [search, setSearch] = useState("");

  const filteredBreeds = BREEDS_CATALOG.filter(b => 
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="facts-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Wave upper decoration banner */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4">
        <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
          <BookOpen className="w-5.5 h-5.5" /> Breed Encyclo-paw-dia
        </h1>
        <p className="text-stone-450 text-xs mt-1">Explore medical indicators, care tips, and grooming regimes for seven key breeds</p>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* Search Input bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
          <input
            id="breed-search-input"
            type="text"
            placeholder="Search Persian, Orange Tabby, Siamese..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-orange-300 shadow-xs placeholder:text-stone-400 font-semibold"
          />
        </div>

        {/* HORIZONTAL CAROUSEL SELECTOR */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-wider text-stone-400 font-extrabold px-1">Select Breed Blueprint</span>
          <div className="flex gap-2.5 overflow-x-auto py-1 scrollbar-none scroll-smooth">
            {filteredBreeds.map((breed) => (
              <button
                key={breed.id}
                id={`breed-tab-${breed.id}`}
                onClick={() => setSelectedBreed(breed)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-full shrink-0 text-xs font-bold transition-all border shadow-sm ${
                  selectedBreed?.id === breed.id
                    ? "bg-stone-900 border-stone-900 text-white scale-102"
                    : "bg-white border-stone-200 text-stone-700 hover:border-orange-200"
                }`}
              >
                <span>{breed.emoji}</span>
                <span>{breed.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* MAIN BENTO CARD OF CHOSEN BREED */}
        {selectedBreed ? (
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4.5 animate-fade-in" id="breed-detail-card">
            {/* Header part with gradient icon box & title */}
            <div className="flex items-center gap-3.5">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${selectedBreed.imageColor} flex items-center justify-center text-3xl shadow-xs shrink-0 font-bold`}>
                {selectedBreed.emoji}
              </div>
              <div>
                <h2 className="text-base font-extrabold text-stone-850 flex items-center gap-1">
                  {selectedBreed.name} <Award className="w-4 h-4 text-orange-500" />
                </h2>
                <p className="text-[11px] text-stone-550 italic font-medium leading-tight">{selectedBreed.subtitle}</p>
              </div>
            </div>

            {/* Personality section */}
            <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-100">
              <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 mb-1 flex items-center gap-1">
                🧠 Feline Personality & Aura
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-semibold">{selectedBreed.personality}</p>
            </div>

            {/* Bento metrics Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-orange-50/25 p-3.5 rounded-2xl border border-orange-100">
                <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-orange-800 mb-1 flex items-center gap-1">
                  🧴 Grooming regime
                </h4>
                <p className="text-[11px] text-stone-700 leading-normal font-semibold">{selectedBreed.grooming}</p>
              </div>

              <div className="bg-teal-50/25 p-3.5 rounded-2xl border border-teal-100">
                <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-teal-800 mb-1 flex items-center gap-1">
                  🐟 Nutritional specs
                </h4>
                <p className="text-[11px] text-stone-700 leading-normal font-semibold">{selectedBreed.foodNeeds}</p>
              </div>
            </div>

            {/* Health concerns alert warning */}
            <div className="bg-red-50/40 p-3.5 rounded-2xl border border-red-50 text-[11px] space-y-1">
              <h4 className="font-extrabold uppercase tracking-wider text-red-800 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-red-500" /> Clinical Predispositions
              </h4>
              <p className="text-stone-700 leading-relaxed font-semibold">{selectedBreed.healthIssues}</p>
            </div>

            {/* Expert tips */}
            <div className="bg-yellow-50/30 p-3.5 rounded-2xl border border-amber-250 text-[11px] space-y-1">
              <h4 className="font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500" /> MeowMate Guardian Tips
              </h4>
              <p className="text-stone-750 font-semibold leading-relaxed">{selectedBreed.careTips}</p>
            </div>
          </div>
        ) : (
          <div className="text-center p-8 text-stone-400 text-xs italic">
            No breeds matched your catalog search.
          </div>
        )}
      </div>
    </div>
  );
}
