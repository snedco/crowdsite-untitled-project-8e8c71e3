import { useState } from "react";

export default function Hero() {
  const [currentWeight, setCurrentWeight] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [weeklyLoss, setWeeklyLoss] = useState("1");
  const [unit, setUnit] = useState("lbs");
  const [result, setResult] = useState<null | { weeks: number; calories: number }>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    setResult(null);
    const cw = parseFloat(currentWeight);
    const gw = parseFloat(goalWeight);
    const wl = parseFloat(weeklyLoss);

    if (isNaN(cw) || isNaN(gw) || isNaN(wl)) {
      setError("Please fill in all fields with valid numbers.");
      return;
    }
    if (gw >= cw) {
      setError("Goal weight must be less than current weight.");
      return;
    }
    if (wl <= 0) {
      setError("Weekly loss must be greater than 0.");
      return;
    }

    const maxLoss = unit === "lbs" ? 2 : 0.9;
    if (wl > maxLoss) {
      setError(`For safety, weekly loss should not exceed ${maxLoss} ${unit}.`);
      return;
    }

    const totalLoss = cw - gw;
    const weeks = Math.ceil(totalLoss / wl);
    // 1 lb ≈ 3500 kcal, 1 kg ≈ 7700 kcal
    const calPerWeek = unit === "lbs" ? wl * 3500 : wl * 7700;
    const dailyDeficit = Math.round(calPerWeek / 7);

    setResult({ weeks, calories: dailyDeficit });
  }

  function reset() {
    setCurrentWeight("");
    setGoalWeight("");
    setWeeklyLoss("1");
    setUnit("lbs");
    setResult(null);
    setError("");
  }

  const inputClass =
    "w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500";

  return (
    <section className="px-6 py-20 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-2">
        Weight Loss Calculator
      </h1>
      <p className="text-zinc-400 text-center mb-10">
        Estimate how long it will take to reach your goal weight.
      </p>

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col gap-5">
        {/* Unit toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => { setUnit("lbs"); setWeeklyLoss("1"); setResult(null); }}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${
              unit === "lbs"
                ? "bg-emerald-600 text-white"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
            }`}
          >
            lbs
          </button>
          <button
            onClick={() => { setUnit("kg"); setWeeklyLoss("0.5"); setResult(null); }}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${
              unit === "kg"
                ? "bg-emerald-600 text-white"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
            }`}
          >
            kg
          </button>
        </div>

        {/* Current weight */}
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Current Weight ({unit})</label>
          <input
            type="number"
            min="0"
            placeholder={`e.g. ${unit === "lbs" ? "200" : "90"}`}
            value={currentWeight}
            onChange={(e) => setCurrentWeight(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Goal weight */}
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Goal Weight ({unit})</label>
          <input
            type="number"
            min="0"
            placeholder={`e.g. ${unit === "lbs" ? "160" : "70"}`}
            value={goalWeight}
            onChange={(e) => setGoalWeight(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Weekly loss */}
        <div>
          <label className="block text-sm text-zinc-400 mb-1">
            Weekly Loss Goal ({unit}/week)
          </label>
          <input
            type="number"
            min="0.1"
            step="0.1"
            max={unit === "lbs" ? "2" : "0.9"}
            placeholder={unit === "lbs" ? "0.5 – 2" : "0.2 – 0.9"}
            value={weeklyLoss}
            onChange={(e) => setWeeklyLoss(e.target.value)}
            className={inputClass}
          />
          <p className="text-xs text-zinc-500 mt-1">
            Recommended: {unit === "lbs" ? "0.5 – 2 lbs" : "0.2 – 0.9 kg"} per week
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={calculate}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 transition text-white font-semibold py-2 rounded-lg"
          >
            Calculate
          </button>
          <button
            onClick={reset}
            className="px-4 bg-zinc-800 hover:bg-zinc-700 transition text-zinc-300 font-semibold py-2 rounded-lg"
          >
            Reset
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-2 bg-emerald-950 border border-emerald-800 rounded-xl p-6 text-center">
            <p className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-1">Your Estimate</p>
            <p className="text-4xl font-bold text-white">
              {result.weeks} <span className="text-2xl font-medium text-zinc-300">weeks</span>
            </p>
            <p className="text-zinc-400 mt-1 text-sm">
              (~{Math.round(result.weeks / 4.33)} months)
            </p>
            <div className="mt-4 border-t border-emerald-900 pt-4">
              <p className="text-zinc-400 text-sm">
                Suggested daily calorie deficit
              </p>
              <p className="text-2xl font-bold text-emerald-400">
                {result.calories} <span className="text-base font-medium text-zinc-400">kcal/day</span>
              </p>
            </div>
          </div>
        )}
      </div>

      <p className="mt-6 text-xs text-zinc-600 max-w-md text-center">
        This calculator provides estimates only and is not a substitute for professional medical advice. Consult a healthcare provider before starting any weight-loss program.
      </p>
    </section>
  );
}
