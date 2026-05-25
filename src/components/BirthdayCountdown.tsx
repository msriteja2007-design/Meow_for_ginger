import React, { useState, useEffect } from "react";
import { Gift, Sparkles, Heart } from "lucide-react";

interface BirthdayCountdownProps {
  birthdayString: string; // "YYYY-MM-DD"
  catName: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
}

export default function BirthdayCountdown({ birthdayString, catName }: BirthdayCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isToday: false
  });

  useEffect(() => {
    if (!birthdayString) return;

    const calculateTime = () => {
      const bdayParts = birthdayString.split("-");
      if (bdayParts.length !== 3) return;

      const birthDate = new Date(birthdayString);
      const today = new Date();
      
      // Check if month and date are identical (today is the birthday!)
      const isToday = 
        today.getMonth() === birthDate.getMonth() && 
        today.getDate() === birthDate.getDate();

      // Create next birthday date
      let nextBday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
      
      // Strip time elements of both for pure date comparison relative to today
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      // If it has passed this year, advance the target to next year
      if (nextBday.getTime() < todayMidnight.getTime()) {
        nextBday.setFullYear(today.getFullYear() + 1);
      }

      const diffMs = nextBday.getTime() - today.getTime();

      if (isToday) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true });
        return;
      }

      // Safeguard against negative bounds
      const activeDiff = diffMs < 0 ? 0 : diffMs;

      const days = Math.floor(activeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((activeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((activeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((activeDiff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isToday: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [birthdayString]);

  if (!birthdayString) {
    return (
      <div className="bg-amber-50 text-amber-800 border border-amber-200 rounded-3xl p-4 flex items-center gap-3.5 shadow-xs font-sans">
        <div className="p-2.5 bg-orange-500 text-white rounded-2xl">
          <Gift className="w-5 h-5" />
        </div>
        <div className="text-xs">
          <p className="font-bold">Set {catName || "your cat"}'s birthday!</p>
          <p className="text-amber-600/80 text-[10px] mt-0.5">Edit Profile to see the countdown sparkles.</p>
        </div>
      </div>
    );
  }

  // CELEBRATION BIRTHDAY SCREEN / VIEW
  if (timeLeft.isToday) {
    return (
      <div 
        id="birthday-celebration-banner" 
        className="bg-gradient-to-br from-rose-100 via-pink-50 to-orange-100 border-2 border-pink-200 rounded-[32px] p-5 text-center shadow-md relative overflow-hidden animate-pulse font-sans"
      >
        {/* Floating background graphic sparkles */}
        <div className="absolute top-1.5 left-2.5 text-lg">🎈</div>
        <div className="absolute top-3 right-3 text-lg animate-bounce">🎁</div>
        <div className="absolute bottom-2 left-6 text-lg">👑</div>
        <div className="absolute bottom-3 right-6 text-lg">🐟</div>

        <div className="space-y-3.5 relative z-10">
          <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto shadow-sm border-2 border-white relative">
            <Sparkles className="w-6 h-6 animate-spin text-amber-200" />
            <span className="absolute -top-1.5 -right-1.5 text-[15px]">🎂</span>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-base font-black text-rose-800 font-sans tracking-tight uppercase">
              👑 Happy Meowday, {catName}! 🎉
            </h3>
            <p className="text-stone-700 text-[11px] leading-relaxed max-w-[280px] mx-auto font-medium">
              Today is {catName}'s special day! High-paw values of tuna bites, wet catnip snacks, and endless cozy cuddles are strictly recommended! ❤️🐈🐾
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/70 backdrop-blur-xs text-[10px] font-extrabold uppercase text-pink-600 rounded-full border border-pink-100 tracking-wider">
            🍰 Feline Treats on the Double!
          </span>
        </div>
      </div>
    );
  }

  // GEOMETRIC BALANCE REAL-TIME COUNTDOWN TIMER
  return (
    <div 
      id="birthday-countdown-card"
      className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-3xl p-4.5 font-sans flex flex-col justify-between gap-3 shadow-xs"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500 text-white rounded-xl shadow-xs">
            <Gift className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-bold text-indigo-400 block tracking-widest leading-none">Days to Celebration</span>
            <span className="text-[11px] text-stone-700 font-extrabold inline-block mt-1">
              {catName}'s Birthday countdown
            </span>
          </div>
        </div>
        <span className="text-[9px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md font-bold font-mono">
          🎂 {birthdayString}
        </span>
      </div>

      {/* Grid numbers */}
      <div className="grid grid-cols-4 gap-2 text-center select-none">
        {[
          { val: timeLeft.days, unit: "Days" },
          { val: timeLeft.hours, unit: "Hrs" },
          { val: timeLeft.minutes, unit: "Mins" },
          { val: timeLeft.seconds, unit: "Secs" }
        ].map((block, i) => (
          <div 
            key={i} 
            className="bg-white/80 border border-indigo-100/50 rounded-2xl py-2 px-1 shadow-2xs"
          >
            <strong className="text-xl font-bold font-sans tracking-tight text-indigo-900 block leading-tight">
              {block.val.toString().padStart(2, "0")}
            </strong>
            <span className="text-[8px] uppercase tracking-wider text-stone-400 block font-bold mt-0.5">
              {block.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
