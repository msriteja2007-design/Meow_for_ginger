import React, { useState } from "react";
import { 
  DollarSign, 
  Calendar, 
  Tag, 
  FileText, 
  Plus, 
  Trash2, 
  ArrowLeft, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  ArrowUpDown 
} from "lucide-react";
import { ExpenseRecord } from "../types";

interface FinancesPageProps {
  expenses: ExpenseRecord[];
  onAddExpense: (rec: ExpenseRecord) => void;
  onDeleteExpense: (id: string) => void;
  onBack: () => void;
}

type PeriodFilter = "all" | "monthly" | "yearly";

export default function FinancesPage({ 
  expenses, 
  onAddExpense, 
  onDeleteExpense, 
  onBack 
}: FinancesPageProps) {
  // Expense Form State
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseRecord["category"]>("Food");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Period filters
  const [period, setPeriod] = useState<PeriodFilter>("all");
  // Select active year / month
  const [selectedYear, setSelectedYear] = useState(() => new Date().getFullYear().toString());
  const [selectedMonth, setSelectedMonth] = useState(() => (new Date().getMonth() + 1).toString().padStart(2, "0"));

  // Sort State
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Category palette mappings for modern pastel theme
  const categoryMeta: Record<ExpenseRecord["category"], { color: string; bg: string; border: string }> = {
    Food: { color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100" },
    Toys: { color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
    Litter: { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    Medical: { color: "text-teal-600", bg: "bg-teal-50", border: "border-teal-100" },
    Grooming: { color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
    Other: { color: "text-stone-600", bg: "bg-stone-50", border: "border-stone-100" }
  };

  // Filter logic based on Monthly / Yearly ranges
  const filteredExpenses = expenses.filter((exp) => {
    if (period === "all") return true;
    
    // exp.date is in format YYYY-MM-DD
    const [year, month] = exp.date.split("-");
    if (period === "yearly") {
      return year === selectedYear;
    }
    if (period === "monthly") {
      return year === selectedYear && month === selectedMonth;
    }
    return true;
  });

  // Sort Logic
  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortBy === "date") {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortOrder === "desc" ? timeB - timeA : timeA - timeB;
    } else {
      return sortOrder === "desc" ? b.amount - a.amount : a.amount - b.amount;
    }
  });

  // Aggregate stats
  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Group by Category helper
  const categorySums = filteredExpenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {} as Record<ExpenseRecord["category"], number>);

  const budgetProgressPercent = totalAmount > 200 ? 100 : (totalAmount / 200) * 100;

  // Handle new expense Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) return;

    const newRec: ExpenseRecord = {
      id: "exp_" + Date.now(),
      date,
      category,
      description: description.trim() || `${category} purchase`,
      amount: parseFloat(parseFloat(amount).toFixed(2))
    };

    onAddExpense(newRec);
    
    // Reset Form
    setAmount("");
    setDescription("");
    setDate(new Date().toISOString().split("T")[0]);
    setIsAddOpen(false);
  };

  // Pre-fetch all available years for dropdown selection
  const availableYears = Array.from(
    new Set([
      currentYear(),
      ...expenses.map((e) => e.date.split("-")[0])
    ])
  ).sort((a, b) => b.localeCompare(a));

  function currentYear() {
    return new Date().getFullYear().toString();
  }

  const toggleSort = (type: "date" | "amount") => {
    if (sortBy === type) {
      setSortOrder(prev => prev === "desc" ? "asc" : "desc");
    } else {
      setSortBy(type);
      setSortOrder("desc");
    }
  };

  return (
    <div id="finances-page-root" className="pb-24 bg-stone-50 min-h-screen font-sans">
      {/* Header Banner */}
      <div className="bg-white border-b border-stone-200 text-stone-850 p-6 rounded-b-[32px] shadow-xs mb-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            id="btn-finances-back"
            onClick={onBack}
            className="p-1.5 bg-stone-50 border border-stone-200 text-stone-600 rounded-full hover:bg-stone-100 transition-all"
            title="Go back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold font-sans flex items-center gap-2 text-stone-900">
              <DollarSign className="w-5.5 h-5.5 text-emerald-500 bg-emerald-50 p-0.5 rounded-lg border border-emerald-100" /> Kitty Finances
            </h1>
            <p className="text-stone-450 text-xs mt-1">Audit expenses, set filters and category budgets</p>
          </div>
        </div>
        <button
          id="btn-trigger-add-expense"
          onClick={() => setIsAddOpen(!isAddOpen)}
          className="p-2.5 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-500 rounded-2xl active:scale-95 transition-all text-xs font-bold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Log Expense
        </button>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* ADD EXPENSE COLLAPSIBLE SHEET */}
        {isAddOpen && (
          <form 
            onSubmit={handleSubmit} 
            id="form-add-expense"
            className="bg-white rounded-3xl p-5 border border-stone-200 shadow-[0_6px_20px_rgba(40,30,20,0.04)] space-y-4 animate-fade-in"
          >
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold text-stone-800 flex items-center gap-2">
                💰 New Transaction Log
              </h3>
              <button 
                type="button" 
                onClick={() => setIsAddOpen(false)}
                className="text-stone-400 hover:text-stone-600 text-xs font-bold"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Amount ($)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-stone-400 text-xs font-semibold">$</span>
                  <input
                    id="finance-input-amount"
                    type="number"
                    step="0.01"
                    required
                    placeholder="25.50"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-7 pr-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Transaction Date</label>
                <input
                  id="finance-input-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Category type</label>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {(["Food", "Medical", "Toys", "Grooming", "Litter", "Other"] as const).map((catName) => {
                  const meta = categoryMeta[catName];
                  const isCur = category === catName;
                  return (
                    <button
                      key={catName}
                      type="button"
                      onClick={() => setCategory(catName)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all border ${
                        isCur 
                          ? "bg-stone-900 border-stone-900 text-white" 
                          : `${meta.bg} ${meta.color} ${meta.border}`
                      }`}
                    >
                      {catName === "Medical" ? "🩹 Vet/Medical" : catName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Brief Purchase Note</label>
              <input
                id="finance-input-desc"
                type="text"
                required
                maxLength={80}
                placeholder="e.g. Royal Canin sensitive digestion wet cans"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>

            <button
              id="btn-save-new-expense"
              type="submit"
              className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs shadow-xs active:scale-95 transition-all"
            >
              Add Expense Record
            </button>
          </form>
        )}

        {/* PERIOD HIGHLIGHT BUDGET & TOTALS CARD */}
        <div id="finance-highlights-card" className="bg-white rounded-3xl p-5 border border-stone-150 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-black text-stone-400 tracking-widest flex items-center gap-1.5">
              <PieChart className="w-3.5 h-3.5 text-stone-400" /> Financial Period Summary
            </span>
            <div className="flex gap-1.5 bg-stone-100 p-0.5 rounded-xl border border-stone-200">
              {(["all", "monthly", "yearly"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPeriod(mode)}
                  className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase transition-all ${
                    period === mode 
                      ? "bg-white text-stone-850 shadow-xs" 
                      : "text-stone-400 hover:text-stone-600"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Sibling settings for periods */}
          {period !== "all" && (
            <div className="grid grid-cols-2 gap-2 p-2 bg-stone-50 border border-stone-150 rounded-2xl animate-fade-in text-xs">
              <div>
                <label className="block text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-1">Pick Year</label>
                <select
                  id="select-vintage-year"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full p-1.5 bg-white border border-stone-200 rounded-lg outline-none font-bold text-stone-700"
                >
                  {availableYears.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              {period === "monthly" && (
                <div>
                  <label className="block text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-1">Pick Month</label>
                  <select
                    id="select-vintage-month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full p-1.5 bg-white border border-stone-200 rounded-lg outline-none font-bold text-stone-700"
                  >
                    {[
                      { val: "01", name: "January" },
                      { val: "02", name: "February" },
                      { val: "03", name: "March" },
                      { val: "04", name: "April" },
                      { val: "05", name: "May" },
                      { val: "06", name: "June" },
                      { val: "07", name: "July" },
                      { val: "08", name: "August" },
                      { val: "09", name: "September" },
                      { val: "10", name: "October" },
                      { val: "11", name: "November" },
                      { val: "12", name: "December" }
                    ].map((m) => (
                      <option key={m.val} value={m.val}>{m.name}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between items-end">
            <div>
              <span className="text-[11px] font-bold text-stone-500 block">Total Spending</span>
              <strong className="text-3xl font-black font-sans tracking-tight text-stone-900 block mt-0.5">
                ${totalAmount.toFixed(2)}
              </strong>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Est. Cat Budget</span>
              <span className="text-xs font-mono font-bold text-stone-605 block mt-0.5">
                ${totalAmount.toFixed(0)} / $200.00
              </span>
            </div>
          </div>

          {/* Budget tracker visual progress bar */}
          <div className="space-y-1.5 pt-1">
            <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200/50">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  budgetProgressPercent >= 90 ? "bg-rose-500" : budgetProgressPercent >= 70 ? "bg-amber-400" : "bg-emerald-500"
                }`}
                style={{ width: `${budgetProgressPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[9px] text-stone-400 font-bold uppercase tracking-wider">
              <span>0% Spud limit</span>
              <span>{budgetProgressPercent.toFixed(0)}% Utilized</span>
              <span>100% Limit</span>
            </div>
          </div>
        </div>

        {/* CATEGORICAL SPENDING DISTRIBUTION (Aesthetic geometric lists) */}
        <div id="finance-distribution-card" className="bg-white rounded-3xl p-5 border border-stone-150 shadow-xs space-y-3.5">
          <h3 className="text-xs font-sans font-bold text-stone-850 uppercase tracking-widest border-b pb-1.5 flex items-center justify-between">
            <span>Distrib-paw-tion by Category</span>
            <span className="font-mono text-[9px] text-stone-400 font-normal">Based on filters</span>
          </h3>

          <div className="space-y-3">
            {Object.keys(categoryMeta).map((key) => {
              const catName = key as ExpenseRecord["category"];
              const amt = categorySums[catName] || 0;
              const meta = categoryMeta[catName];
              const pct = totalAmount > 0 ? (amt / totalAmount) * 100 : 0;

              return (
                <div key={catName} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-semibold text-stone-700">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${meta.bg} border ${meta.border}`} />
                      {catName === "Medical" ? "Vet / Medical" : catName}
                    </span>
                    <span className="font-mono text-stone-900 font-bold">
                      ${amt.toFixed(2)} <span className="text-stone-400 font-medium text-[10px]">({pct.toFixed(0)}%)</span>
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        catName === "Food" ? "bg-orange-400" :
                        catName === "Toys" ? "bg-indigo-400" :
                        catName === "Litter" ? "bg-amber-400" :
                        catName === "Medical" ? "bg-teal-400" :
                        catName === "Grooming" ? "bg-rose-400" : "bg-stone-400"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* DETAILED TRANSACTION LEDGER */}
        <div id="finance-ledger-detail-card" className="bg-white rounded-3xl p-5 border border-stone-150 shadow-xs space-y-3.5">
          <div className="flex justify-between items-center border-b pb-1.5">
            <h3 className="text-xs font-sans font-bold text-stone-850 uppercase tracking-widest flex items-center gap-1">
              📜 Detailed Ledger
            </h3>
            
            {/* Sorting Toggles */}
            <div className="flex gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => toggleSort("date")}
                className={`py-0.5 px-2 rounded-md font-bold flex items-center gap-1 transition-all ${
                  sortBy === "date" 
                    ? "bg-stone-100 text-stone-800 border border-stone-250" 
                    : "text-stone-400 hover:text-stone-605"
                }`}
              >
                Date {sortBy === "date" && (sortOrder === "desc" ? "↓" : "↑")}
              </button>
              <button
                type="button"
                onClick={() => toggleSort("amount")}
                className={`py-0.5 px-2 rounded-md font-bold flex items-center gap-1 transition-all ${
                  sortBy === "amount" 
                    ? "bg-stone-100 text-stone-800 border border-stone-250" 
                    : "text-stone-400 hover:text-stone-650"
                }`}
              >
                Price {sortBy === "amount" && (sortOrder === "desc" ? "↓" : "↑")}
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {sortedExpenses.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-stone-400 text-xs italic">No expenses match your filtering criteria.</p>
                <p className="text-stone-300 text-[10px] mt-1">Try changing period limits or adding one above!</p>
              </div>
            ) : (
              sortedExpenses.map((exp) => {
                const meta = categoryMeta[exp.category];
                return (
                  <div 
                    key={exp.id} 
                    className="flex justify-between items-center p-3.5 bg-stone-50 hover:bg-stone-100/70 rounded-2xl border border-stone-150 transition-all text-xs"
                  >
                    <div className="min-w-0 flex-1 pr-3">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md border ${meta.bg} ${meta.color} ${meta.border}`}>
                          {exp.category === "Medical" ? "Medical 🩺" : exp.category}
                        </span>
                        <span className="font-mono text-[9px] text-stone-400 font-bold">{exp.date}</span>
                      </div>
                      <span className="font-extrabold text-stone-850 truncate block leading-tight">
                        {exp.description}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 font-bold font-mono text-stone-900 text-right shrink-0">
                      <span>${exp.amount.toFixed(2)}</span>
                      <button
                        type="button"
                        onClick={() => onDeleteExpense(exp.id)}
                        className="p-1.5 bg-white hover:bg-rose-50 text-stone-300 hover:text-rose-500 rounded-lg border border-stone-200 hover:border-rose-200 transition-all shadow-xs"
                        title="Delete expense line"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
