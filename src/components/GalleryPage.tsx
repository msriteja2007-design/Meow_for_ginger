import React, { useState, useRef } from "react";
import { 
  Image as ImageIcon, 
  Camera, 
  Plus, 
  ArrowLeft, 
  Heart, 
  Calendar, 
  Tag, 
  Trash2, 
  Maximize2, 
  X, 
  Sparkles, 
  CloudLightning,
  Send,
  UserCheck
} from "lucide-react";
import { storage, isFirebaseConfigured } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export interface GalleryPhoto {
  id: string;
  url: string;
  category: "Daily Moments" | "Special Occasions" | "Play Time" | "Feast Mode" | "Sleepy Cozy";
  date: string;
  caption: string;
}

interface GalleryPageProps {
  profilePic: string;
  onUpdateProfilePic: (url: string) => void;
  catName: string;
  onBack: () => void;
}

const PRESET_GALLERY_IMAGES: GalleryPhoto[] = [
  {
    id: "g_1",
    url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=405",
    category: "Daily Moments",
    date: "2026-05-20",
    caption: "Luna looking cute on the living room rug, waiting for her lunch."
  },
  {
    id: "g_2",
    url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=405",
    category: "Special Occasions",
    date: "2026-05-18",
    caption: "Special bowtie photoshoot in the afternoon."
  },
  {
    id: "g_3",
    url: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=405",
    category: "Play Time",
    date: "2026-05-24",
    caption: "Trying on tiny toy glasses. She was not pleased but tolerated it for Churus."
  }
];

export default function GalleryPage({ 
  profilePic, 
  onUpdateProfilePic, 
  catName, 
  onBack 
}: GalleryPageProps) {
  // Gallery state list
  const [photos, setPhotos] = useState<GalleryPhoto[]>(() => {
    const saved = localStorage.getItem("meowmate_rich_gallery");
    return saved ? JSON.parse(saved) : PRESET_GALLERY_IMAGES;
  });

  // Active category filter
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  // Form upload fields
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState<GalleryPhoto["category"]>("Daily Moments");
  const [photoDate, setPhotoDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Lightbox view state
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync to localstorage
  const savePhotos = (newList: GalleryPhoto[]) => {
    setPhotos(newList);
    localStorage.setItem("meowmate_rich_gallery", JSON.stringify(newList));
  };

  // Drag and drop / file trigger helpers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFilePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Submit Photo upload
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!filePreview || !selectedFile) {
      setUploadError("⚠️ Please select an image file first.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    let hostedUrl = filePreview; // Default to base64 for offline mode

    try {
      // If Firebase cloud storage setup is active, upload file!
      if (isFirebaseConfigured && storage) {
        const storageRef = ref(storage, `cat_gallery/${Date.now()}_${selectedFile.name}`);
        const snapshot = await uploadBytes(storageRef, selectedFile);
        hostedUrl = await getDownloadURL(snapshot.ref);
      }
    } catch (err) {
      console.error("Firebase Storage Upload Error:", err);
      // Fallback gracefully to Base64 data (so it still saves locally and remains functional!)
      console.warn("Falling back to local Base64 storage");
    }

    const newPhoto: GalleryPhoto = {
      id: "photo_" + Date.now(),
      url: hostedUrl,
      category,
      date: photoDate,
      caption: caption.trim() || `${catName}'s cute pose`
    };

    const updatedList = [newPhoto, ...photos];
    savePhotos(updatedList);

    // Reset Form
    setSelectedFile(null);
    setFilePreview(null);
    setCaption("");
    setIsUploadOpen(false);
    setIsUploading(false);
  };

  // Delete Photo action
  const handleDeletePhoto = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const confirmed = window.confirm("Are you sure you want to remove this photo?");
    if (confirmed) {
      const updated = photos.filter(p => p.id !== id);
      savePhotos(updated);
      if (activePhoto?.id === id) {
        setActivePhoto(null);
      }
    }
  };

  const setAsProfilePhoto = (url: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onUpdateProfilePic(url);
    alert(`🎉 Successfully updated ${catName}'s profile photo!`);
  };

  const filteredPhotos = photos.filter(p => {
    if (selectedFilter === "All") return true;
    return p.category === selectedFilter;
  });

  const categoriesList: Array<GalleryPhoto["category"]> = [
    "Daily Moments",
    "Special Occasions",
    "Play Time",
    "Feast Mode",
    "Sleepy Cozy"
  ];

  return (
    <div id="gallery-page-root" className="pb-24 bg-stone-50 min-h-screen font-sans">
      
      {/* Header Banner */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            id="btn-gallery-back"
            onClick={onBack}
            className="p-1.5 bg-stone-50 border border-stone-200 text-stone-600 rounded-full hover:bg-stone-100 transition-all font-bold shrink-0"
            title="Go back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
              <ImageIcon className="w-5.5 h-5.5 text-orange-500 bg-orange-50 p-0.5 rounded-lg border border-orange-100 animate-pulse" /> Pet Photo Gallery
            </h1>
            <p className="text-stone-450 text-xs mt-1">Capture, categorize and set profile moments</p>
          </div>
        </div>
        <button
          id="btn-trigger-upload-moments"
          onClick={() => setIsUploadOpen(!isUploadOpen)}
          className="p-2.5 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-500 rounded-2xl active:scale-95 transition-all text-xs font-extrabold flex items-center gap-1"
        >
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        
        {/* CONNECTION STATUS BANNER */}
        <div className="p-3 bg-white border border-stone-200 rounded-2xl text-[11px] text-stone-600 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isFirebaseConfigured ? "bg-emerald-500" : "bg-orange-400"}`} />
            <span>Image Host: <strong className="font-bold">{isFirebaseConfigured ? "Firebase Cloud Storage" : "Offline Sandbox"}</strong></span>
          </div>
          {!isFirebaseConfigured && (
            <span className="text-[9px] uppercase font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
              Local Mode
            </span>
          )}
        </div>

        {/* COMPREHENSIVE UPLOAD FORM SHEET */}
        {isUploadOpen && (
          <form 
            onSubmit={handleUploadSubmit} 
            id="form-gallery-upload"
            className="bg-white rounded-3xl p-5 border border-stone-200 shadow-[0_6px_24px_rgba(40,30,20,0.04)] space-y-4 animate-fade-in"
          >
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold text-stone-880 flex items-center gap-1.5">
                📸 Capture New Kitty Moment
              </h3>
              <button 
                type="button" 
                onClick={() => setIsUploadOpen(false)}
                className="text-stone-400 hover:text-stone-600 text-xs font-bold"
              >
                Close
              </button>
            </div>

            {uploadError && (
              <div className="p-2.5 bg-rose-50 border border-rose-250 text-rose-700 text-xs rounded-xl font-medium">
                {uploadError}
              </div>
            )}

            {/* Upload visual area */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-stone-200 hover:border-orange-400 transition-all cursor-pointer bg-stone-50 rounded-2xl p-6 text-center space-y-2 relative"
              id="upload-drag-zone"
            >
              {filePreview ? (
                <div className="relative aspect-video max-h-36 mx-auto rounded-xl overflow-hidden border border-stone-200 shadow-xs">
                  <img src={filePreview} alt="upload preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-all">
                    <span className="text-white text-[11px] font-bold">Replace photo</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="w-10 h-10 bg-orange-50 border border-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <Camera className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-stone-700">Click to choose image or capture</p>
                  <p className="text-[10px] text-stone-400 font-medium">Supports gallery & live mobile camera feeds</p>
                </div>
              )}
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                capture="environment" // Instructs mobile browser to offer camera directly
                onChange={handleFileChange}
                className="hidden" 
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Moment Category</label>
                <select
                  id="gallery-input-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300 font-bold text-stone-700"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Photo Date</label>
                <input
                  id="gallery-input-date"
                  type="date"
                  required
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300 text-stone-750"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Aesthetic Caption</label>
              <input
                id="gallery-input-caption"
                type="text"
                required
                maxLength={100}
                placeholder="e.g. Luna trying on her red winter socks!"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>

            <button
              id="btn-upload-submit-save"
              type="submit"
              disabled={isUploading}
              className={`w-full py-2.5 ${isUploading ? "bg-orange-300 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"} text-white font-bold rounded-2xl text-xs shadow-xs active:scale-95 transition-all`}
            >
              {isUploading ? "Uploading Image to Host..." : "Add Picture to Gallery"}
            </button>
          </form>
        )}

        {/* PILL-BASED SLIDING CATEGORY FILTER */}
        <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none" id="gallery-category-pills">
          {["All", ...categoriesList].map((val) => {
            const isSelected = selectedFilter === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setSelectedFilter(val)}
                className={`px-3 py-1.5 border rounded-full text-[10px] font-bold uppercase transition-all shrink-0 ${
                  isSelected 
                    ? "bg-orange-500 border-orange-500 text-white font-black" 
                    : "bg-white border-stone-200 text-stone-500 hover:text-stone-800"
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>

        {/* CORE PHOTO GRID (2 COLUMNS) WITH DETAILS */}
        <div className="grid grid-cols-2 gap-3" id="photo-album-grid">
          {filteredPhotos.length === 0 ? (
            <div className="col-span-2 text-center py-16 bg-white rounded-3xl border border-stone-150 p-6">
              <ImageIcon className="w-12 h-12 text-stone-300 mx-auto mb-2" />
              <p className="text-stone-400 text-xs italic">No kitty memories found in {selectedFilter}.</p>
              <p className="text-[10px] text-stone-300 mt-0.5">Click "Add Photo" to immortalize their funny poses!</p>
            </div>
          ) : (
            filteredPhotos.map((photo) => (
              <div 
                key={photo.id}
                onClick={() => setActivePhoto(photo)}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200 group cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 flex flex-col relative"
              >
                {/* Image layout container */}
                <div id={`album-card-${photo.id}`} className="aspect-square relative w-full overflow-hidden bg-stone-100">
                  <img 
                    src={photo.url} 
                    alt={photo.caption} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category overlay */}
                  <span className="absolute top-2 left-2 text-[8px] font-black uppercase tracking-wider bg-black/60 text-white px-1.5 py-0.5 rounded-md backdrop-blur-xs">
                    {photo.category}
                  </span>

                  {/* Profile Indicator match */}
                  {profilePic === photo.url && (
                    <div className="absolute top-2 right-2 bg-emerald-500 text-white p-1 rounded-full shadow-xs" title="Currently Profile Icon">
                      <UserCheck className="w-3 h-3" />
                    </div>
                  )}

                  {/* Action hover tools */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setActivePhoto(photo); }}
                      className="p-1 px-2.5 bg-white text-stone-900 rounded-lg text-[9px] font-bold hover:bg-stone-50"
                    >
                      Maximize
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeletePhoto(photo.id, e)}
                      className="p-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      title="Remove picture"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-2 text-[11px] leading-tight flex-1 flex flex-col justify-between">
                  <p className="font-semibold text-stone-800 line-clamp-2 mb-1.5">{photo.caption}</p>
                  <p className="font-mono text-[9px] text-stone-400 font-bold flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" /> {photo.date}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* LIGHTBOX / MAXIMIZED MODAL OVERLAY */}
        {activePhoto && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in font-sans"
            onClick={() => setActivePhoto(null)}
          >
            <div 
              className="bg-white rounded-[32px] overflow-hidden max-w-sm w-full shadow-2xl relative border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button top-right */}
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-all z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square bg-stone-100 relative w-full overflow-hidden">
                <img 
                  src={activePhoto.url} 
                  alt={activePhoto.caption} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md border bg-orange-50 border-orange-100 text-orange-500">
                    {activePhoto.category}
                  </span>
                  <span className="font-mono text-stone-400 font-bold text-[10px] flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {activePhoto.date}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-stone-400 block">Caption / Moment Details</span>
                  <p className="text-stone-850 font-bold text-xs leading-relaxed">{activePhoto.caption}</p>
                </div>

                <div className="flex gap-2 pt-2 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={(e) => setAsProfilePhoto(activePhoto.url, e)}
                    className="flex-1 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <UserCheck className="w-4 h-4" /> Set as Profile
                  </button>
                  
                  <button
                    type="button"
                    onClick={(e) => handleDeletePhoto(activePhoto.id, e)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-500 rounded-xl transition-all"
                    title="Delete moment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
