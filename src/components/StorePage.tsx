import { useState } from "react";
import { ShoppingBag, Star, HelpCircle, ExternalLink, Plus, DollarSign, Wallet, Check } from "lucide-react";
import { ExpenseRecord } from "../types";

interface StorePageProps {
  onLogExpense: (record: ExpenseRecord) => void;
}

interface Product {
  id: string;
  category: "Food" | "Toys" | "Litter" | "Grooming" | "Posts";
  title: string;
  price: number;
  rating: number;
  reviews: string;
  image: string;
  link: string;
  sponsor: boolean;
  desc: string;
}

const PRODUCTS_REGISTRY: Product[] = [
  {
    id: "p_1",
    category: "Food",
    title: "PurrPerfect Wild Salmon & Taurine Wet Gravy Pack",
    price: 18.99,
    rating: 4.9,
    reviews: "320 reviews",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=250",
    link: "https://www.google.com/search?q=cat+salmon+wet+food",
    sponsor: true,
    desc: "100% grain-free premium salmon broth pack with added taurine amino acids for cardiac, retinal, and thick-fur support."
  },
  {
    id: "p_2",
    category: "Toys",
    title: "Chasing-Tail Interactive 3-Level Ball Carousel",
    price: 14.50,
    rating: 4.8,
    reviews: "1.2K reviews",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=250",
    link: "https://www.google.com/search?q=cat+carousel+toy",
    sponsor: false,
    desc: "Active rotating ball ring that satisfies stalking and swiping instincts. Reduces stress and burns off kitten energies easily."
  },
  {
    id: "p_3",
    category: "Litter",
    title: "OdorLock Natural Pine Clumping Eco-Litter (10kg)",
    price: 24.00,
    rating: 4.7,
    reviews: "820 reviews",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=250",
    link: "https://www.google.com/search?q=cat+pine+litter",
    sponsor: true,
    desc: "Biodegradable pine pellets that trap odors instantly. 99% dust-free which protects sensitive feline airways and asthma prone lines."
  },
  {
    id: "p_4",
    category: "Grooming",
    title: "WhiskerGlide Ergonomic Slicker Undercoat comb",
    price: 11.20,
    rating: 4.9,
    reviews: "480 reviews",
    image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=250",
    link: "https://www.google.com/search?q=cat+slicker+brush",
    sponsor: false,
    desc: "Fine stainless steel bristles that collect dead hairs gently without scratching delicate skin folds."
  },
  {
    id: "p_5",
    category: "Posts",
    title: "SkyRise Multi-Level Cat Scratching Condo with Teasers",
    price: 68.00,
    rating: 4.9,
    reviews: "240 reviews",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=250",
    link: "https://www.google.com/search?q=cat+scratching+tree+condo",
    sponsor: false,
    desc: "Durable sisal columns coupled with deep plush rest clouds. Standing 52 inches tall for high-ground nesting lovers."
  },
  {
    id: "p_6",
    category: "Food",
    title: "KittenGrowth Organic Dried Kibbles with Whey Protein",
    price: 22.50,
    rating: 4.8,
    reviews: "150 reviews",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=250",
    link: "https://www.google.com/search?q=kitten+dry+food+organic",
    sponsor: false,
    desc: "Mini-kibbles tailored for tiny baby jaws, enriched with DHA, essential fatty acids, and calcium for sturdy skeletal frames."
  }
];

export default function StorePage({ onLogExpense }: StorePageProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [loggedItemIds, setLoggedItemIds] = useState<string[]>([]);
  
  const options = ["All", "Food", "Toys", "Litter", "Grooming", "Posts"];

  const filtered = categoryFilter === "All"
    ? PRODUCTS_REGISTRY
    : PRODUCTS_REGISTRY.filter(p => p.category === categoryFilter);

  const handlePurchaseLog = (item: Product) => {
    // Log as an expense in parent tracker
    const exp: ExpenseRecord = {
      id: "exp_store_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      category: item.category === "Posts" ? "Toys" : item.category,
      description: `Bought ${item.title}`,
      amount: item.price
    };
    onLogExpense(exp);

    // mark as logged locally using state
    setLoggedItemIds(prev => [...prev, item.id]);
    setTimeout(() => {
      setLoggedItemIds(prev => prev.filter(id => id !== item.id));
    }, 2800);
  };

  return (
    <div id="store-page" className="pb-24 bg-stone-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4">
        <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
          <ShoppingBag className="w-5.5 h-5.5 text-orange-500" /> Affiliate Cat Store
        </h1>
        <p className="text-stone-450 text-xs mt-1">Recommended products, affiliate links, and instant budget updates</p>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* WALLET INTEGRITY ADVICE CARD */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-4 flex gap-3 items-center">
          <div className="p-2 bg-amber-500 text-white rounded-2xl shrink-0">
            <Wallet className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-[11px] font-extrabold text-amber-900 uppercase tracking-widest">
              Smart Care Integration
            </h4>
            <p className="text-[10px] text-stone-600 font-medium">To keep track of kitty costs, configure items and tap "Add to Expense Tracker" to update your metrics instantly!</p>
          </div>
        </div>

        {/* Categories horizontally */}
        <div className="flex gap-2.5 overflow-x-auto py-1 scrollbar-none">
          {options.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[10px] font-extrabold shrink-0 border uppercase tracking-wider transition-all ${
                categoryFilter === cat
                  ? "bg-stone-900 border-stone-900 text-white shadow-sm"
                  : "bg-white border-stone-200 text-stone-600 hover:border-orange-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PRODUCTS CARDS GRID */}
        <div className="space-y-4">
          {filtered.map((item) => {
            const hasLogged = loggedItemIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-150 shadow-xs flex flex-col relative"
              >
                {/* Sponsor badge */}
                {item.sponsor && (
                  <span className="absolute top-3 left-3 bg-stone-900/80 text-amber-300 text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full z-10">
                    🐾 MeowMate Choice
                  </span>
                )}

                {/* Cover split */}
                <div className="flex gap-3 p-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-stone-100 shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] text-orange-600 uppercase font-bold">{item.category}</span>
                        <div className="flex items-center gap-0.5 text-amber-500 font-bold text-[10px]">
                          <Star className="w-3 h-3 fill-amber-500" /> {item.rating}
                        </div>
                      </div>
                      <h3 className="text-xs font-extrabold text-stone-850 line-clamp-2 mt-0.5 leading-tight">{item.title}</h3>
                      <p className="text-[10px] text-stone-450 mt-1 line-clamp-1">{item.desc}</p>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <strong className="text-sm text-stone-900 font-black font-mono">${item.price.toFixed(2)}</strong>
                      <span className="text-[9px] text-stone-400 font-medium">{item.reviews}</span>
                    </div>
                  </div>
                </div>

                {/* BOTTOM BUTTON ACTION FOOTERS */}
                <div className="bg-stone-50 px-4 py-2.5 border-t border-stone-100 flex gap-2">
                  {/* EXPENSE LOG TRIGGER */}
                  <button
                    type="button"
                    onClick={() => handlePurchaseLog(item)}
                    id={`btn-purchase-log-${item.id}`}
                    className={`flex-1 py-2 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1.5 transition-all ${
                      hasLogged
                        ? "bg-emerald-500 text-white scale-98"
                        : "bg-white text-stone-700 border border-stone-250 hover:bg-orange-50 hover:border-orange-200"
                    }`}
                  >
                    {hasLogged ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Logged to Expenses!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Log Purchase Expense</span>
                      </>
                    )}
                  </button>

                  {/* VENDOR EXTERNAL LINK */}
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center"
                    title="Affiliate external window"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
