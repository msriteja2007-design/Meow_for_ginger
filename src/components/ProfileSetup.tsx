import React, { useState } from "react";
import { Camera, Save, ArrowLeft, Cat, Sparkles, AlertTriangle } from "lucide-react";
import { CatProfile } from "../types";

interface ProfileSetupProps {
  initialProfile: CatProfile | null;
  onSave: (profile: CatProfile) => void;
  onCancel?: () => void;
}

// Predefined adorable cat avatar selections for fast placeholder testing
const PRESET_AVATARS = [
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200", // Cute Tabby Kitten
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200", // Sleeping Orange Cat
  "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=200", // Cat with sunglasses
  "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=200", // Curious grey cat 
  "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=200"  // Majestic Persian
];

const CAT_BREEDS_OPTIONS = [
  "Orange Tabby",
  "Persian",
  "Siamese",
  "Maine Coon",
  "Bengal",
  "Ragdoll",
  "Indian / Indie Cat",
  "British Shorthair",
  "Sphynx",
  "Mixed Breed"
];

export default function ProfileSetup({ initialProfile, onSave, onCancel }: ProfileSetupProps) {
  const [ownerName, setOwnerName] = useState(initialProfile?.ownerName || "");
  const [catName, setCatName] = useState(initialProfile?.catName || "");
  const [breed, setBreed] = useState(initialProfile?.breed || "Orange Tabby");
  const [age, setAge] = useState(initialProfile?.age || "");
  const [gender, setGender] = useState<"Male" | "Female">(initialProfile?.gender || "Female");
  const [photoUrl, setPhotoUrl] = useState(initialProfile?.photoUrl || PRESET_AVATARS[1]);
  const [favoriteFood, setFavoriteFood] = useState(initialProfile?.favoriteFood || "");
  const [foodAllergies, setFoodAllergies] = useState(initialProfile?.foodAllergies || "");
  const [healthNotes, setHealthNotes] = useState(initialProfile?.healthNotes || "");
  const [vaccinationStatus, setVaccinationStatus] = useState<"Up to Date" | "Needs Dose" | "Unvaccinated">(
    initialProfile?.vaccinationStatus || "Needs Dose"
  );
  const [neuteredStatus, setNeuteredStatus] = useState<"Neutered/Spayed" | "Incomplete">(
    initialProfile?.neuteredStatus || "Neutered/Spayed"
  );
  const [birthday, setBirthday] = useState(initialProfile?.birthday || "2024-06-01");
  const [message, setMessage] = useState<string | null>(null);

  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPhotoUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !catName) {
      setMessage("⚠️ Please provide Owner Name and Cat Name to save.");
      return;
    }

    const compiledProfile: CatProfile = {
      ownerName,
      catName,
      breed,
      age,
      gender,
      photoUrl,
      favoriteFood,
      foodAllergies,
      healthNotes,
      vaccinationStatus,
      neuteredStatus,
      birthday
    };
    onSave(compiledProfile);
  };

  return (
    <div id="profile-setup" className="pb-24 bg-stone-50 min-h-screen">
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-orange-400 to-amber-400 text-white p-6 shadow-sm flex items-center justify-between sticky top-0 z-10 rounded-b-3xl">
        <div className="flex items-center gap-3">
          {onCancel && (
            <button
              id="btn-profile-cancel"
              onClick={onCancel}
              className="p-1.5 bg-orange-500/30 rounded-full hover:bg-orange-500/50 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-xl font-bold font-sans">
              {initialProfile ? "Update Kitty Card" : "Let's meet your Kitty!"}
            </h1>
            <p className="text-amber-50 text-xs">Fill out MeowMate core credentials</p>
          </div>
        </div>
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <Cat className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {message && (
          <div className="p-3 bg-amber-50 rounded-xl text-stone-700 text-xs border border-amber-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <span>{message}</span>
          </div>
        )}

        {/* PROFILE PIC CARD */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 flex flex-col items-center">
          <div className="relative mb-3">
            <img
              id="cat-preview-pic"
              src={photoUrl}
              alt="Cat Preview"
              className="w-28 h-28 rounded-full border-4 border-orange-100 object-cover shadow-sm bg-stone-100"
            />
            <label className="absolute bottom-0 right-0 bg-orange-500 text-white p-2 rounded-full cursor-pointer shadow-md hover:bg-orange-600 border border-white">
              <Camera className="w-4 h-4" />
              <input
                id="file-photo-upload"
                type="file"
                accept="image/*"
                onChange={handleLocalImageUpload}
                className="hidden"
              />
            </label>
          </div>
          <p className="text-xs text-stone-500 font-sans text-center mb-4">
            Take a real photo, import a file, or choose from our favorite avatars below:
          </p>

          <div className="flex gap-2.5 overflow-x-auto py-1 w-full justify-center max-w-xs scrollbar-none">
            {PRESET_AVATARS.map((url, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPhotoUrl(url)}
                className={`w-10 h-10 rounded-full overflow-hidden border-2 shrink-0 ${
                  photoUrl === url ? "border-orange-500 scale-110 shadow-sm" : "border-stone-200 opacity-70"
                } transition-all`}
              >
                <img src={url} alt={`Preset ${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* CORE DETAILS */}
        <form onSubmit={handleSubmit} className="space-y-4" id="form-cat-profile">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
            <h3 className="text-sm font-sans font-bold text-stone-800 flex items-center gap-1.5 border-b pb-2">
              <Sparkles className="w-4 h-4 text-orange-500" /> Co-parent & Kitty Identity
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Owner Name</label>
                <input
                  id="owner-name-input"
                  type="text"
                  required
                  placeholder="e.g. Alice"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Cat Name</label>
                <input
                  id="cat-name-input"
                  type="text"
                  required
                  placeholder="e.g. Luna"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Breed Type</label>
                <select
                  id="breed-select"
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                >
                  {CAT_BREEDS_OPTIONS.map((val) => (
                    <option key={val} value={val}>
                      {val}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Age Detail</label>
                <input
                  id="age-input"
                  type="text"
                  placeholder="e.g. 2 Years"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Gender</label>
                <div className="flex bg-stone-100 rounded-xl p-0.5">
                  <button
                    type="button"
                    onClick={() => setGender("Female")}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      gender === "Female"
                        ? "bg-white text-orange-600 shadow-sm font-bold"
                        : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    Female 🎀
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("Male")}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      gender === "Male"
                        ? "bg-white text-indigo-600 shadow-sm font-bold"
                        : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    Male 👔
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Birthday 🎂</label>
                <input
                  id="birthday-input"
                  type="date"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                />
              </div>
            </div>
          </div>

          {/* VETERINARY & NUTRITION CARDS */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
            <h3 className="text-sm font-sans font-bold text-stone-800 flex items-center gap-1.5 border-b pb-2">
              🍎 Nutrition & Allergies
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Favorite Food</label>
                <input
                  id="fav-food-input"
                  type="text"
                  placeholder="e.g. Salmon wet treat"
                  value={favoriteFood}
                  onChange={(e) => setFavoriteFood(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Known Allergies</label>
                <input
                  id="allergy-input"
                  type="text"
                  placeholder="e.g. Grain, Chicken / None"
                  value={foodAllergies}
                  onChange={(e) => setFoodAllergies(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-150 space-y-4">
            <h3 className="text-sm font-sans font-bold text-stone-800 flex items-center gap-1.5 border-b pb-2">
              🩺 Medical & Surgery Status
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Vaccinations</label>
                <select
                  id="vaccination-select"
                  value={vaccinationStatus}
                  onChange={(e) => setVaccinationStatus(e.target.value as any)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                >
                  <option value="Up to Date">🐾 Up to Date</option>
                  <option value="Needs Dose">⚠️ Needs Dose</option>
                  <option value="Unvaccinated">🚫 Unvaccinated</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Neutered/Spayed</label>
                <select
                  id="neutered-select"
                  value={neuteredStatus}
                  onChange={(e) => setNeuteredStatus(e.target.value as any)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none"
                >
                  <option value="Neutered/Spayed">✂️ Neutered / Spayed</option>
                  <option value="Incomplete">⏳ Intact / Standard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">Veterinary / Daily Notes</label>
              <textarea
                id="notes-textarea"
                rows={2}
                placeholder="e.g. Loves climbing bookcases. Suffers minor dry skin in winters."
                value={healthNotes}
                onChange={(e) => setHealthNotes(e.target.value)}
                className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-orange-300 outline-none resize-none"
              />
            </div>
          </div>

          <button
            id="btn-save-profile"
            type="submit"
            className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all text-sm"
          >
            <Save className="w-4.5 h-4.5" />
            <span>Save Kitty Card</span>
          </button>
        </form>
      </div>
    </div>
  );
}
