import { useState, useEffect } from 'react';
import { Wallet, AlertTriangle, X } from 'lucide-react';
import { formatZAR } from '../api/client';
import { useCart } from '../context/CartContext';

export default function BudgetPlannerBar() {
  const {
    budgetLimit,
    setBudgetLimit,
    subtotal,
    remainingBudget,
    budgetAlert,
    setBudgetAlert
  } = useCart();

  const [inputVal, setInputVal] = useState(budgetLimit ? String(budgetLimit) : '');

  useEffect(() => {
    setInputVal(budgetLimit ? String(budgetLimit) : '');
  }, [budgetLimit]);

  const handleApply = (e) => {
    e.preventDefault();
    setBudgetLimit(inputVal);
  };

  const pctUsed = budgetLimit ? Math.min(100, Math.round((subtotal / budgetLimit) * 100)) : 0;
  const isFull = budgetLimit !== null && subtotal >= budgetLimit;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-sky-50 text-[#0B4DA2]">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Smart Shopping Budget Planner</h3>
            <p className="text-xs text-slate-500">
              Set a maximum spend limit (e.g. R 50,000) to prevent overspending while shopping.
            </p>
          </div>
        </div>

        <form onSubmit={handleApply} className="flex flex-wrap items-center gap-2">
          {[15000, 30000, 50000].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setInputVal(String(preset));
                setBudgetLimit(preset);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                budgetLimit === preset
                  ? 'bg-[#0B4DA2] text-white border-[#0B4DA2]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0B4DA2]'
              }`}
            >
              {formatZAR(preset)}
            </button>
          ))}

          <input
            type="number"
            min="0"
            step="100"
            placeholder="Custom Budget (R)"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-36 px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold"
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-lg bg-[#0B4DA2] hover:bg-[#083a7c] text-white text-xs font-bold transition"
          >
            Set Limit
          </button>
          {budgetLimit !== null && (
            <button
              type="button"
              onClick={() => {
                setInputVal('');
                setBudgetLimit(null);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold"
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {budgetLimit !== null && (
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-700">
              Cart Spend: <strong>{formatZAR(subtotal)}</strong> of <strong>{formatZAR(budgetLimit)}</strong> ({pctUsed}%)
            </span>
            <span className={isFull ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
              {isFull ? 'Budget Cap Reached' : `${formatZAR(remainingBudget)} Remaining`}
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                pctUsed >= 100 ? 'bg-rose-600' : pctUsed >= 80 ? 'bg-amber-500' : 'bg-[#0B4DA2]'
              }`}
              style={{ width: `${pctUsed}%` }}
            />
          </div>
        </div>
      )}

      {budgetAlert && (
        <div className="flex items-center justify-between gap-2 bg-rose-50 border border-rose-200 text-rose-700 px-3 py-2 rounded-lg text-xs font-semibold">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{budgetAlert}</span>
          </div>
          <button
            type="button"
            onClick={() => setBudgetAlert('')}
            className="text-rose-500 hover:text-rose-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}