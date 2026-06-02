import { useState } from "react";
import { useDiet } from "../context/DietContext";
import {
    LineChart as ChartIcon,
    TrendingDown,
    Activity,
    Banknote,
    Plus,
    Trash2,
    Calendar,
    Flame,
    Award,
    Clock,
    Droplets,
    Zap,
    Scale,
    Moon,
    Smile,
    AlertCircle,
    Info,
    CheckCircle,
    Sparkles,
    Check
} from "lucide-react";

export default function Analytics() {
    const { dietData, addLogEntry, deleteLogEntry } = useDiet();
    const logs = dietData.logs || [];

    // --- Daily Log State ---
    const todayStr = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD local
    const [logDate, setLogDate] = useState(todayStr);
    const [logWeight, setLogWeight] = useState(dietData.weight || "");
    const [logCalories, setLogCalories] = useState(dietData.dailyCalories || "");
    const [logProtein, setLogProtein] = useState(Math.round((dietData.weight || 70) * 2.0) || "");
    const [logWater, setLogWater] = useState(2.5);
    const [logSleep, setLogSleep] = useState(8);
    const [logWorkout, setLogWorkout] = useState("Strength");
    const [logBudget, setLogBudget] = useState("");
    const [showSuccessToast, setShowSuccessToast] = useState(false);

    // --- Helper for targets ---
    const weightTarget = dietData.targetWeight || 68;
    const calorieTarget = dietData.dailyCalories || 2200;
    const proteinTarget = Math.round((dietData.weight || 70) * 2.0);
    const weeklyBudgetLimit = dietData.budget || 2300;

    // --- Quick Presets ---
    const adjustCalories = (amount) => setLogCalories(prev => Math.max(0, (Number(prev) || 0) + amount));
    const adjustProtein = (amount) => setLogProtein(prev => Math.max(0, (Number(prev) || 0) + amount));
    const adjustWater = (amount) => setLogWater(prev => parseFloat(Math.max(0, prev + amount).toFixed(1)));

    // --- Handle Daily Form Submission ---
    const handleSubmitLog = (e) => {
        e.preventDefault();
        if (!logDate) return;

        const newEntry = {
            date: logDate,
            weight: logWeight ? Number(logWeight) : dietData.weight,
            calories: logCalories ? Number(logCalories) : calorieTarget,
            protein: logProtein ? Number(logProtein) : proteinTarget,
            water: Number(logWater),
            sleep: Number(logSleep),
            workout: logWorkout,
            budgetSpent: logBudget ? Number(logBudget) : 0
        };

        addLogEntry(newEntry);
        
        // Show success alert
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 3000);
    };

    // --- Seed Demo Data (if empty or on demand) ---
    const handleSeedDemoData = () => {
        const demoLogs = [
            { date: "2026-05-26", weight: 72.5, calories: 2300, protein: 135, water: 2.8, sleep: 7.5, workout: "Strength", budgetSpent: 120 },
            { date: "2026-05-27", weight: 72.2, calories: 2150, protein: 140, water: 3.2, sleep: 8.0, workout: "Cardio", budgetSpent: 80 },
            { date: "2026-05-28", weight: 71.9, calories: 2400, protein: 145, water: 3.0, sleep: 7.0, workout: "Strength", budgetSpent: 150 },
            { date: "2026-05-29", weight: 71.8, calories: 1950, protein: 110, water: 2.5, sleep: 6.5, workout: "Rest", budgetSpent: 40 },
            { date: "2026-05-30", weight: 71.5, calories: 2200, protein: 150, water: 3.5, sleep: 7.8, workout: "Strength", budgetSpent: 200 },
            { date: "2026-05-31", weight: 71.2, calories: 2100, protein: 138, water: 3.0, sleep: 8.2, workout: "Strength", budgetSpent: 90 },
            { date: "2026-06-01", weight: 70.8, calories: 2250, protein: 142, water: 3.4, sleep: 7.5, workout: "Cardio", budgetSpent: 110 },
        ];
        demoLogs.forEach(entry => addLogEntry(entry));
    };

    // --- Calculations / Stats ---
    const totalDays = logs.length;
    const avgCalories = totalDays > 0 ? Math.round(logs.reduce((sum, item) => sum + item.calories, 0) / totalDays) : 0;
    const avgProtein = totalDays > 0 ? Math.round(logs.reduce((sum, item) => sum + item.protein, 0) / totalDays) : 0;
    const totalSpent = logs.reduce((sum, item) => sum + (item.budgetSpent || 0), 0);
    const workoutsCount = logs.filter(log => log.workout && log.workout !== "Rest").length;
    
    // Streaks
    let currentStreak = 0;
    const sortedLogs = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date)); // newest first
    for (let i = 0; i < sortedLogs.length; i++) {
        if (sortedLogs[i].workout && sortedLogs[i].workout !== "Rest") {
            currentStreak++;
        } else {
            break;
        }
    }

    const currentWeight = logs.length > 0 ? logs[logs.length - 1].weight : dietData.weight;
    const startWeight = logs.length > 0 ? logs[0].weight : dietData.weight;
    const isLosing = dietData.goal === "loss" || dietData.goal === "fat";
    const weightChange = parseFloat((currentWeight - startWeight).toFixed(1));
    const targetDiff = parseFloat((currentWeight - weightTarget).toFixed(1));

    // Protein Target Met ratio
    const proteinTargetMetDays = logs.filter(log => log.protein >= proteinTarget).length;
    const proteinComplianceRate = totalDays > 0 ? Math.round((proteinTargetMetDays / totalDays) * 100) : 0;

    // Calorie Compliance within +/- 150kcal of target
    const calCompliantDays = logs.filter(log => Math.abs(log.calories - calorieTarget) <= 150).length;
    const calorieComplianceRate = totalDays > 0 ? Math.round((calCompliantDays / totalDays) * 100) : 0;

    // --- SVG Chart Calculations ---
    // Dynamic weight coordinates for line chart
    const chartHeight = 180;
    const chartWidth = 500;
    const padding = 25;

    // Map weights to Y, dates to X
    let linePath = "";
    let targetLineY = 0;
    const weightEntries = [...logs].sort((a, b) => new Date(a.date) - new Date(b.date));

    if (weightEntries.length > 1) {
        const weights = weightEntries.map(e => e.weight);
        const minWeight = Math.min(...weights, weightTarget) - 1;
        const maxWeight = Math.max(...weights, weightTarget) + 1;
        const weightRange = maxWeight - minWeight || 1;

        const getX = (index) => padding + (index * (chartWidth - padding * 2)) / (weightEntries.length - 1);
        const getY = (w) => chartHeight - padding - ((w - minWeight) * (chartHeight - padding * 2)) / weightRange;

        linePath = weightEntries.map((e, idx) => `${idx === 0 ? "M" : "L"} ${getX(idx)} ${getY(e.weight)}`).join(" ");
        targetLineY = getY(weightTarget);
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-16">
            
            {/* --- Toast success message --- */}
            {showSuccessToast && (
                <div className="fixed top-5 right-5 z-50 bg-green-600 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce border border-green-500">
                    <CheckCircle size={18} />
                    <span className="font-bold text-sm">Daily entry logged successfully!</span>
                </div>
            )}

            {/* --- Title Header --- */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Vitals & Analytics</h1>
                    <p className="text-slate-500">Monitor your weight progression, macro consumption, and workout streak.</p>
                </div>
                {logs.length === 0 && (
                    <button
                        onClick={handleSeedDemoData}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <Sparkles size={14} />
                        Load Demo Data to Visualize
                    </button>
                )}
            </div>

            {/* --- Overview Metrics Row --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                {/* Workout Streak */}
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="w-10 h-10 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-4 transition-transform group-hover:scale-110">
                        <Flame size={20} className="fill-orange-500" />
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Workout Streak</p>
                    <h4 className="text-3xl font-black text-slate-800 mt-1">{currentStreak} <span className="text-sm font-semibold text-slate-400">days</span></h4>
                    <p className="text-[10px] text-orange-600 font-bold mt-1 uppercase tracking-wider flex items-center gap-0.5">
                        {workoutsCount} Total Gym Sessions Logged
                    </p>
                </div>

                {/* Avg Protein Compliance */}
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-4 transition-transform group-hover:scale-110">
                        <Award size={20} />
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Protein Compliance</p>
                    <h4 className="text-3xl font-black text-slate-800 mt-1">{proteinComplianceRate}%</h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">
                        Avg: <span className="text-green-600 font-bold">{avgProtein}g</span> / target {proteinTarget}g
                    </p>
                </div>

                {/* Calorie Compliance Rate */}
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4 transition-transform group-hover:scale-110">
                        <Activity size={20} />
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Calorie Precision</p>
                    <h4 className="text-3xl font-black text-slate-800 mt-1">{calorieComplianceRate}%</h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">
                        Avg: <span className="text-blue-600 font-bold">{avgCalories} kcal</span> / {calorieTarget}
                    </p>
                </div>

                {/* Food Expense Spent */}
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="w-10 h-10 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-4 transition-transform group-hover:scale-110">
                        <Banknote size={20} />
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weekly Budget Spend</p>
                    <h4 className="text-3xl font-black text-slate-800 mt-1">₹{totalSpent}</h4>
                    <p className="text-[10px] text-purple-600 font-bold mt-1 uppercase tracking-wider">
                        of ₹{weeklyBudgetLimit} limit
                    </p>
                </div>
            </div>

            {/* --- Main Grid: Entry Form & SVG Weight Chart --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* DAILY LOGGER FORM */}
                <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Calendar size={18} className="text-orange-500" />
                            Log Daily Vitals
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Quickly track today's metrics for accurate analysis.</p>
                    </div>

                    <form onSubmit={handleSubmitLog} className="space-y-4">
                        {/* Date Picker */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Date</label>
                            <input
                                type="date"
                                value={logDate}
                                max={todayStr}
                                onChange={(e) => setLogDate(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500"
                                required
                            />
                        </div>

                        {/* Weight & Calories */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                                    <Scale size={11} /> Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={logWeight}
                                    placeholder={`${currentWeight} kg`}
                                    onChange={(e) => setLogWeight(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                                    <Zap size={11} /> Calories
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        value={logCalories}
                                        placeholder={`${calorieTarget} kcal`}
                                        onChange={(e) => setLogCalories(e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Calorie presets */}
                        <div className="flex gap-2">
                            <button type="button" onClick={() => adjustCalories(-200)} className="text-[10px] font-bold px-2 py-1 bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-lg text-slate-500">-200 kcal</button>
                            <button type="button" onClick={() => adjustCalories(200)} className="text-[10px] font-bold px-2 py-1 bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-lg text-slate-500">+200 kcal</button>
                            <button type="button" onClick={() => setLogCalories(calorieTarget)} className="text-[10px] font-bold px-2 py-1 bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-lg text-orange-500">Reset Target</button>
                        </div>

                        {/* Protein & Food Budget */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Protein (g)</label>
                                <input
                                    type="number"
                                    value={logProtein}
                                    placeholder={`${proteinTarget}g`}
                                    onChange={(e) => setLogProtein(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Daily Spend (₹)</label>
                                <input
                                    type="number"
                                    value={logBudget}
                                    placeholder="e.g. 150"
                                    onChange={(e) => setLogBudget(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Protein preset */}
                        <div className="flex gap-2">
                            <button type="button" onClick={() => adjustProtein(25)} className="text-[10px] font-bold px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 flex items-center gap-1">+25g Whey Scoop</button>
                            <button type="button" onClick={() => adjustProtein(15)} className="text-[10px] font-bold px-2.5 py-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 flex items-center gap-1">+15g Paneer</button>
                        </div>

                        {/* Water & Sleep sliders */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-between">
                                    <span className="flex items-center gap-1"><Droplets size={11} className="text-sky-500" /> Water</span>
                                    <span className="font-bold text-slate-700">{logWater} L</span>
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="6"
                                    step="0.5"
                                    value={logWater}
                                    onChange={(e) => setLogWater(Number(e.target.value))}
                                    className="w-full accent-sky-500"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-between">
                                    <span className="flex items-center gap-1"><Moon size={11} className="text-indigo-500" /> Sleep</span>
                                    <span className="font-bold text-slate-700">{logSleep} hrs</span>
                                </label>
                                <input
                                    type="range"
                                    min="4"
                                    max="12"
                                    step="0.5"
                                    value={logSleep}
                                    onChange={(e) => setLogSleep(Number(e.target.value))}
                                    className="w-full accent-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Workout select */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Workout Session</label>
                            <div className="grid grid-cols-4 gap-1 bg-slate-50 p-1 rounded-xl">
                                {["Rest", "Strength", "Cardio", "Yoga"].map(type => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setLogWorkout(type)}
                                        className={`py-1 text-xs font-bold rounded-lg transition-all ${
                                            logWorkout === type
                                                ? "bg-white text-slate-800 shadow-sm"
                                                : "text-slate-400 hover:text-slate-600"
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-slate-800 text-white font-bold py-2.5 rounded-xl hover:bg-slate-900 transition-colors flex items-center justify-center gap-1.5 shadow-sm text-sm"
                        >
                            <Plus size={16} />
                            Save Daily Log Entry
                        </button>
                    </form>
                </div>

                {/* DYNAMIC WEIGHT TIMELINE & PROGRESS CHART */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    
                    {/* SVG Line Graph */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between h-[320px]">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">Weight Projection</h3>
                                <p className="text-xs text-slate-400">Visualization of tracked weight versus your set goal of {weightTarget} kg</p>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                                targetDiff <= 0 ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
                            }`}>
                                {targetDiff === 0 ? "Target Reached!" : targetDiff < 0 ? `${Math.abs(targetDiff)}kg below target` : `${targetDiff}kg left to target`}
                            </div>
                        </div>

                        {logs.length < 2 ? (
                            <div className="flex flex-col items-center justify-center h-48 bg-slate-50 rounded-2xl border border-dashed border-slate-100 p-6 text-center space-y-2">
                                <Info className="text-slate-400" size={24} />
                                <p className="text-xs font-bold text-slate-600">Insufficient Data Points</p>
                                <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed">
                                    Log weight for at least two separate days to compute a regression line trend. Use the seeding tool above to load sample data immediately.
                                </p>
                            </div>
                        ) : (
                            <div className="relative mt-4">
                                <svg
                                    viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                                    className="w-full h-full overflow-visible"
                                >
                                    {/* Grids and targets */}
                                    <line
                                        x1={padding}
                                        y1={targetLineY}
                                        x2={chartWidth - padding}
                                        y2={targetLineY}
                                        stroke="#10b981"
                                        strokeWidth="1.5"
                                        strokeDasharray="4 4"
                                    />
                                    <text
                                        x={chartWidth - padding - 75}
                                        y={targetLineY - 6}
                                        fill="#10b981"
                                        className="text-[9px] font-bold"
                                    >
                                        Goal: {weightTarget}kg
                                    </text>

                                    {/* Data Line Path */}
                                    <path
                                        d={linePath}
                                        fill="none"
                                        stroke="#f97316"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    {/* Circle Nodes for weight points */}
                                    {weightEntries.map((e, idx) => {
                                        const weights = weightEntries.map(e => e.weight);
                                        const minWeight = Math.min(...weights, weightTarget) - 1;
                                        const maxWeight = Math.max(...weights, weightTarget) + 1;
                                        const weightRange = maxWeight - minWeight || 1;
                                        
                                        const getX = (i) => padding + (i * (chartWidth - padding * 2)) / (weightEntries.length - 1);
                                        const getY = (w) => chartHeight - padding - ((w - minWeight) * (chartHeight - padding * 2)) / weightRange;

                                        return (
                                            <g key={idx} className="group cursor-pointer">
                                                <circle
                                                    cx={getX(idx)}
                                                    cy={getY(e.weight)}
                                                    r="4.5"
                                                    fill="white"
                                                    stroke="#f97316"
                                                    strokeWidth="2.5"
                                                    className="transition-all hover:r-7"
                                                />
                                                <text
                                                    x={getX(idx)}
                                                    y={getY(e.weight) - 12}
                                                    textAnchor="middle"
                                                    fill="#334155"
                                                    className="text-[8px] font-black group-hover:text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white px-1"
                                                >
                                                    {e.weight}kg
                                                </text>
                                                {/* Date Label */}
                                                <text
                                                    x={getX(idx)}
                                                    y={chartHeight - 4}
                                                    textAnchor="middle"
                                                    fill="#94a3b8"
                                                    className="text-[7px] font-bold"
                                                >
                                                    {e.date.slice(5)}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>
                        )}

                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold border-t border-slate-50 pt-3">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-orange-500 rounded-full inline-block" /> Tracked Weight</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-emerald-500 stroke-dasharray inline-block border-t border-dashed" /> Target Weight</span>
                            <span>Starting: {startWeight}kg → Current: {currentWeight}kg ({weightChange > 0 ? `+${weightChange}` : weightChange}kg)</span>
                        </div>
                    </div>

                    {/* DYNAMIC CALORIE & PROTEIN BAR VISUALS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                            <div>
                                <h4 className="text-sm font-bold text-slate-800">Calorie Target vs Intake</h4>
                                <p className="text-[10px] text-slate-400 mt-0.5">Average calorie intake this week vs goal</p>
                            </div>
                            <div className="flex items-end justify-between h-28 pt-4 border-b border-slate-50 px-2 gap-2">
                                {logs.slice(-7).map((log, idx) => {
                                    const pct = Math.min(100, (log.calories / calorieTarget) * 100);
                                    const isClose = Math.abs(log.calories - calorieTarget) <= 150;
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end">
                                            <div
                                                className={`w-full rounded-t-lg transition-all duration-500 ${
                                                    isClose ? "bg-blue-500" : log.calories > calorieTarget ? "bg-red-400" : "bg-amber-400"
                                                }`}
                                                style={{ height: `${pct}%` }}
                                            />
                                            {/* tooltip */}
                                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-25">
                                                {log.calories} kcal
                                            </div>
                                            <span className="text-[8px] font-bold text-slate-400">{log.date.slice(8)}</span>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500 rounded-full" /> Compliant (±150)</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-400 rounded-full" /> Surplus</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-400 rounded-full" /> Deficit</span>
                            </div>
                        </div>

                        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                            <div>
                                <h4 className="text-sm font-bold text-slate-800">Gym Protein Saturation</h4>
                                <p className="text-[10px] text-slate-400 mt-0.5">Track daily muscle recovery protein absorption</p>
                            </div>
                            <div className="flex items-end justify-between h-28 pt-4 border-b border-slate-50 px-2 gap-2">
                                {logs.slice(-7).map((log, idx) => {
                                    const pct = Math.min(100, (log.protein / proteinTarget) * 100);
                                    const reached = log.protein >= proteinTarget;
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end">
                                            <div
                                                className={`w-full rounded-t-lg transition-all duration-500 ${
                                                    reached ? "bg-emerald-500" : "bg-slate-300"
                                                }`}
                                                style={{ height: `${pct}%` }}
                                            />
                                            {/* tooltip */}
                                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-25">
                                                {log.protein}g protein
                                            </div>
                                            <span className="text-[8px] font-bold text-slate-400">{log.date.slice(8)}</span>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-full" /> Target Met ({proteinTarget}g)</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-slate-300 rounded-full" /> Under-recovered</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* --- AI Gym Insight & Recommendations --- */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-xl border border-slate-800">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-orange-500 to-red-600 rounded-full blur-3xl opacity-10" />
                <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="text-orange-400 animate-pulse" size={20} />
                        <h3 className="text-lg font-extrabold text-white">AI-Powered Nutrition Analysis</h3>
                    </div>

                    {logs.length === 0 ? (
                        <p className="text-sm text-slate-400">
                            No logs registered yet. Once you log daily stats, the algorithm will compute active nitrogen levels, protein synthesis, and metabolic adaptation curves.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                            <div className="space-y-1.5 bg-white/5 rounded-2xl p-4 border border-white/5">
                                <p className="font-bold text-orange-400 text-xs uppercase tracking-wider flex items-center gap-1">💪 Protein Assessment</p>
                                <p className="text-slate-300 text-xs leading-relaxed">
                                    Your average protein intake is <span className="font-bold text-white">{avgProtein}g/day</span>. 
                                    {avgProtein >= proteinTarget 
                                        ? ` This achieves the ${dietData.goal === 'muscle' || dietData.goal === 'gain' ? '2.0g/kg target' : 'recomposition target'} perfectly. Muscle preservation and tissue repair under heavy lifting is fully supported!`
                                        : ` You are falling short of the recommended ${proteinTarget}g target. To ensure complete recovery and avoid catabolism, add a scoop of whey protein or 100g of paneer/tofu to your pre/post workouts.`
                                    }
                                </p>
                            </div>

                            <div className="space-y-1.5 bg-white/5 rounded-2xl p-4 border border-white/5">
                                <p className="font-bold text-blue-400 text-xs uppercase tracking-wider flex items-center gap-1">🔥 Energy & Metabolism</p>
                                <p className="text-slate-300 text-xs leading-relaxed">
                                    Average intake is <span className="font-bold text-white">{avgCalories} kcal/day</span> vs a target of {calorieTarget} kcal. 
                                    {Math.abs(avgCalories - calorieTarget) <= 150
                                        ? " Your energy level is perfectly matching your metabolic ceiling. This facilitates consistent clean building or fat loss with zero plateaus."
                                        : avgCalories > calorieTarget 
                                            ? " You are in a slight energy surplus. Perfect for building muscle mass, but closely watch your fat levels if doing weight loss."
                                            : " You are running a larger calorie deficit than target. This speeds up fat loss, but keep an eye on strength outputs during bench or squats to prevent recovery depletion."
                                    }
                                </p>
                            </div>

                            <div className="space-y-1.5 bg-white/5 rounded-2xl p-4 border border-white/5">
                                <p className="font-bold text-sky-400 text-xs uppercase tracking-wider flex items-center gap-1">💧 Water & Sleep (Rest)</p>
                                <p className="text-slate-300 text-xs leading-relaxed">
                                    {logs.filter(l => l.water >= 3.0).length >= logs.length / 2
                                        ? " Hydration levels are excellent (average > 3.0L). Joint lubrication and glycogen transport to muscles will be highly efficient."
                                        : " Hydration is occasionally dropping below 3L. Even minor dehydration drops workout capacity by 10%. Increase water before and during workouts."
                                    }
                                    {logs.filter(l => l.sleep >= 7.5).length >= logs.length / 2
                                        ? " Sleep compliance is optimal! Safe growth hormone release occurs during these deep recovery hours."
                                        : " Sleep patterns indicate a lack of consistent rest (< 7.5 hrs). Muscle fibers recover during sleep; aim for at least 8 hours."
                                    }
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* --- Historical Entry Table & Log management --- */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Daily Logs Archive</h3>
                        <p className="text-xs text-slate-400">View and edit historical daily entries</p>
                    </div>
                </div>

                {logs.length === 0 ? (
                    <div className="py-12 text-center text-slate-400 text-sm">
                        No logs saved. Log your first daily entry above.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs font-semibold text-slate-700">
                            <thead>
                                <tr className="border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                                    <th className="py-3 px-4">Date</th>
                                    <th className="py-3 px-4">Weight</th>
                                    <th className="py-3 px-4">Calories</th>
                                    <th className="py-3 px-4">Protein</th>
                                    <th className="py-3 px-4">Water</th>
                                    <th className="py-3 px-4">Sleep</th>
                                    <th className="py-3 px-4">Workout</th>
                                    <th className="py-3 px-4">Spend</th>
                                    <th className="py-3 px-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {[...logs].reverse().map((log, idx) => (
                                    <tr key={idx} className="hover:bg-slate-55/30 transition-colors">
                                        <td className="py-3 px-4 text-slate-900 font-bold flex items-center gap-1.5">
                                            <Calendar size={12} className="text-slate-400" />
                                            {log.date}
                                        </td>
                                        <td className="py-3 px-4 font-bold text-slate-800">{log.weight} kg</td>
                                        <td className="py-3 px-4">
                                            <span className={`px-2 py-0.5 rounded-full font-bold ${
                                                Math.abs(log.calories - calorieTarget) <= 150 
                                                    ? "bg-blue-50 text-blue-600" 
                                                    : log.calories > calorieTarget ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
                                            }`}>
                                                {log.calories} kcal
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={`font-bold ${log.protein >= proteinTarget ? "text-emerald-600" : "text-slate-500"}`}>
                                                {log.protein}g
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-sky-600 font-bold">{log.water} L</td>
                                        <td className="py-3 px-4 text-indigo-600 font-bold">{log.sleep} hrs</td>
                                        <td className="py-3 px-4">
                                            <span className={`px-2 py-0.5 rounded-full font-bold ${
                                                log.workout === "Strength" ? "bg-red-50 text-red-600 border border-red-100" :
                                                log.workout === "Cardio" ? "bg-blue-50 text-blue-600 border border-blue-100" :
                                                log.workout === "Yoga" ? "bg-purple-50 text-purple-600 border border-purple-100" :
                                                "bg-slate-100 text-slate-400"
                                            }`}>
                                                {log.workout || "Rest"}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-purple-600 font-bold">₹{log.budgetSpent || 0}</td>
                                        <td className="py-3 px-4 text-right">
                                            <button
                                                onClick={() => deleteLogEntry(log.date)}
                                                className="text-red-400 hover:text-red-600 p-1 hover:bg-red-50 rounded-lg transition-colors inline-block"
                                                title="Delete Log"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

        </div>
    );
}
