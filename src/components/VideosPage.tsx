import { useState } from "react";
import { Tv, Play, Clock, Sparkles, User, ExternalLink, RefreshCw } from "lucide-react";

interface VideoCard {
  id: string;
  category: "Cat care" | "Grooming" | "Feeding" | "Training" | "Funny cat videos" | "Kitten care";
  title: string;
  duration: string;
  author: string;
  views: string;
  thumbnail: string;
  externalUrl: string;
  description: string;
  expertTips: string[];
}

const VIDEOS_REGISTRY: VideoCard[] = [
  {
    id: "v_1",
    category: "Cat care",
    title: "Understanding Cat Body Language: Tails, Ears & Meows",
    duration: "12:45",
    author: "Dr. Rachel Sterling, Feline Behaviorist",
    views: "98K views",
    thumbnail: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400",
    externalUrl: "https://www.youtube.com/results?search_query=cat+body+language",
    description: "Learn how to read what your companion is trying to say. This session covers tail swishes, slow blinks (the cat I-love-you), flattened ears, and various pitches of vocalization.",
    expertTips: [
      "🐾 Slow blinking at your cat helps decrease cortisol levels.",
      "🐾 A tail curved like a question mark indicates they are fully ready for light interaction.",
      "🐾 Whisker positions indicate alertness - pushed forward is highly focused!"
    ]
  },
  {
    id: "v_2",
    category: "Grooming",
    title: "The Ultimate Guide to Brushing, De-shedding & Nail Trimming",
    duration: "18:20",
    author: "Groomer Dan (The Cat Whisperer)",
    views: "140K views",
    thumbnail: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400",
    externalUrl: "https://www.youtube.com/results?search_query=cat+grooming+tutorial",
    description: "Keep carpets clean by managing your cat's undercoat. We review slicker brushes, furminator safety, and demonstrate how to trim claws safely without nicking the sensitive quick.",
    expertTips: [
      "🐾 Only clip the clear, translucent tips of claws; never cut the pink central quick.",
      "🐾 Grooming when the cat is completely sleepy/relaxed reduces defense aggression.",
      "🐾 Reward immediately with high-value churu treat packs."
    ]
  },
  {
    id: "v_3",
    category: "Feeding",
    title: "Wet vs. Dry Food: Veterinary Nutritional Breakdown",
    duration: "9:15",
    author: "Apex Vet Nutrition Council",
    views: "52K views",
    thumbnail: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=400",
    externalUrl: "https://www.youtube.com/results?search_query=cat+wet+vs+dry+food",
    description: "Should you feed only dry kibble, or include hydrated formulas? Dr. Sarah investigates feline insulin indexes, digestion efficiency, moisture thresholds, and optimal raw ingredients.",
    expertTips: [
      "🐾 Constant dry kibble increases risk of urinary blockages in male cats.",
      "🐾 Cats need taurine, which is only found in authentic meat sources. Never feed vegan diets.",
      "🐾 Warm wet food matches natural prey body temperatures, boosting appetite in sick lines."
    ]
  },
  {
    id: "v_4",
    category: "Training",
    title: "Clicker Training Cats: Yes, It Actually Works!",
    duration: "15:05",
    author: "Luna & Friends Training School",
    views: "230K views",
    thumbnail: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=400",
    externalUrl: "https://www.youtube.com/results?search_query=clicker+training+cat",
    description: "Teach your kitten to sit, fetch, and high-five to stimulate their cognitive intelligence and redirect aggressive scratching habits into harmless trick routines.",
    expertTips: [
      "🐾 Click precisely the split-second the desired muscle movement triggers.",
      "🐾 Keep training sessions strictly short (2 - 4 minutes max) so they do not lose focus.",
      "🐾 Clickers correspond to absolute positive safety triggers."
    ]
  },
  {
    id: "v_5",
    category: "Kitten care",
    title: "Feline Infancy: First Year Vaccination, Milk & Litter Routines",
    duration: "22:15",
    author: "Westside Emergency Vet Clinic",
    views: "340K views",
    thumbnail: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=400",
    externalUrl: "https://www.youtube.com/results?search_query=kitten+care+first+weeks",
    description: "Welcome to life with an infant kitten! This crash course covers nursing formulas (never use cow milk!), body temperature regulation, step-by-step toilet teaching, and deworming guidelines.",
    expertTips: [
      "🐾 Never give cow milk—cats are highly lactose intolerant and will get dehydration diarrhea.",
      "🐾 Use non-clumping paper litter for young kittens because they try digesting the clay.",
      "🐾 Stimulate kittens under 3 weeks old gently with a damp warm towel to help them pee."
    ]
  },
  {
    id: "v_6",
    category: "Funny cat videos",
    title: "Most Viral Feline Snagged Jumps & Cardboard box fails",
    duration: "6:10",
    author: "Laughing Kitty Co.",
    views: "1.2M views",
    thumbnail: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=400",
    externalUrl: "https://www.youtube.com/results?search_query=funny+cats+compilation",
    description: "A funny compilation of cats sliding, hunting laser pointers in slow-motion, fitting themselves into microscopic cardboard shoe boxes, and getting startled by cucumbers.",
    expertTips: [
      "🐾 Laughter reduces kitty stress levels! Watching cat videos increases dopamine.",
      "🐾 Play with your cat with active toys to create real successes rather than just lasers.",
      "🐾 Treat boxes on side angles generate cozy dens that reduce cortisol levels."
    ]
  }
];

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<VideoCard | null>(null);

  const categories = ["All", "Cat care", "Grooming", "Feeding", "Training", "Funny cat videos", "Kitten care"];

  const filteredVideos = selectedCategory === "All"
    ? VIDEOS_REGISTRY
    : VIDEOS_REGISTRY.filter(v => v.category === selectedCategory);

  return (
    <div id="videos-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Wave header */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4">
        <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
          <Tv className="w-5.5 h-5.5" /> MeowMate Feline TV
        </h1>
        <p className="text-stone-450 text-xs mt-1">Veterinary class tutorials, styling instructions, and kitten diaries</p>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* Category Horizontal scroll */}
        <div className="flex gap-2.5 overflow-x-auto py-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-[10px] font-extrabold shrink-0 border uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? "bg-stone-900 border-stone-900 text-white shadow-sm"
                  : "bg-white border-stone-200 text-stone-600 hover:border-orange-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* VIDEOS GRID */}
        <div className="space-y-4">
          {filteredVideos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => setActiveVideo(vid)}
              className="bg-white rounded-3xl overflow-hidden border border-stone-150 shadow-sm cursor-pointer group hover:border-orange-300 transition-all flex flex-col"
            >
              {/* Cover Image part */}
              <div className="relative aspect-video w-full overflow-hidden bg-stone-200">
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-stone-900/25 flex items-center justify-center group-hover:bg-stone-900/40 transition-all">
                  <div className="bg-white/90 text-orange-500 p-3 rounded-full shadow-lg group-hover:scale-110 transition-all">
                    <Play className="w-5 h-5 fill-orange-500" />
                  </div>
                </div>
                
                {/* Duration Badge */}
                <span className="absolute bottom-2.5 right-2.5 bg-stone-950/80 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {vid.duration}
                </span>

                {/* Category Badge */}
                <span className="absolute top-2.5 left-2.5 bg-orange-500 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full shadow-sm">
                  {vid.category}
                </span>
              </div>

              {/* Text descriptions */}
              <div className="p-4 space-y-1.5 flex-1">
                <h3 className="text-xs font-extrabold text-stone-850 leading-snug group-hover:text-orange-600 transition-all">
                  {vid.title}
                </h3>
                <p className="text-[10px] text-stone-500 font-medium">By {vid.author}</p>
                <div className="flex items-center gap-1.5 text-[9px] text-stone-400 font-semibold uppercase">
                  <span>{vid.views}</span>
                  <span>•</span>
                  <span>Veterinarian Approved</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DETAILS modal DRAWER (SIMULATED FULL VIDEO IN-APP ADVICE PLAYER) */}
        {activeVideo && (
          <div className="fixed inset-0 bg-stone-900/70 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto flex flex-col">
              {/* Media Player wrapper */}
              <div className="relative aspect-video w-full bg-stone-950">
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="w-full h-full object-cover opacity-80"
                />
                
                <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                  <div className="flex justify-end">
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="p-1 px-2 text-white bg-black/60 rounded-full font-bold hover:bg-black text-[11px]"
                    >
                      Close X
                    </button>
                  </div>

                  {/* Simulated player interface */}
                  <div className="text-white space-y-1 bg-gradient-to-t from-black/80 to-transparent p-2 rounded-xl">
                    <div className="flex items-center justify-between text-[9px] font-mono font-bold">
                      <span className="text-rose-400">🔴 SIMULATED STREAM</span>
                      <span>{activeVideo.duration}</span>
                    </div>
                    {/* progress bar */}
                    <div className="h-1 bg-stone-600 rounded-full overflow-hidden">
                      <div className="h-full w-2/5 bg-rose-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video metrics details split */}
              <div className="p-5 space-y-4 flex-1">
                <div>
                  <span className="text-[9px] bg-orange-100 text-orange-800 font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-widest inline-block mb-1">
                    {activeVideo.category}
                  </span>
                  <h2 className="text-sm font-sans font-extrabold text-stone-850">{activeVideo.title}</h2>
                  <p className="text-[10px] text-stone-400 font-semibold mt-1">Instructor: {activeVideo.author}</p>
                </div>

                <div className="text-xs text-stone-600 bg-stone-50 p-3 rounded-2xl border border-stone-100 leading-relaxed font-semibold">
                  {activeVideo.description}
                </div>

                {/* Expert tip markers */}
                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-wider text-amber-900 font-extrabold font-sans flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-orange-500" /> Veterinary Takeaway bullet keys:
                  </span>
                  <div className="space-y-1.5">
                    {activeVideo.expertTips.map((tip, i) => (
                      <div key={i} className="text-[10px] text-stone-700 bg-stone-105 p-2 rounded-xl font-medium border border-stone-150">
                        {tip}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Redirect reference button */}
                <a
                  href={activeVideo.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <span>Watch real guide on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
