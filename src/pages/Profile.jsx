import { useState } from "react";
import { useDiet } from "../context/DietContext";
import {
    Banknote,
    Target,
    TrendingUp,
    TrendingDown,
    Minus,
    User,
    Activity,
    Heart,
    Clock,
    Utensils,
    AlertTriangle,
    ArrowRight,
    ArrowLeft,
    Check,
    Sparkles,
    Flame,
    Coffee
} from "lucide-react";

export default function Profile() {
    const { dietData, updateDietData } = useDiet();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState(dietData);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSave = () => {
        updateDietData(formData);
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setStep(1);
        }, 3000);
    };

    const nextStep = () => {
        if (validateStep()) {
            setStep(prev => Math.min(prev + 1, 5));
        }
    };

    const prevStep = () => {
        setStep(prev => Math.max(prev - 1, 1));
    };

    const validateStep = () => {
        if (step === 1) {
            if (!formData.age || formData.age < 1 || formData.age > 120) {
                alert("Please enter a valid age.");
                return false;
            }
            if (!formData.height || formData.height < 50 || formData.height > 300) {
                alert("Please enter a valid height (cm).");
                return false;
            }
            if (!formData.weight || formData.weight < 10 || formData.weight > 500) {
                alert("Please enter a valid current weight (kg).");
                return false;
            }
            if (!formData.targetWeight || formData.targetWeight < 10 || formData.targetWeight > 500) {
                alert("Please enter a valid target weight (kg).");
                return false;
            }
        }
        return true;
    };

    // Card Lists for Step Selections
    const activityLevels = [
        { id: "sedentary", label: "Sedentary", desc: "Little or no exercise daily", icon: Minus },
        { id: "lightly", label: "Lightly Active", desc: "Light exercise 1–3 days/week", icon: Activity },
        { id: "moderately", label: "Moderately Active", desc: "Moderate exercise 3–5 days/week", icon: TrendingUp },
        { id: "very", label: "Very Active", desc: "Hard exercise 6–7 days/week", icon: Flame },
        { id: "athlete", label: "Athlete", desc: "Professional training/sports daily", icon: Sparkles }
    ];

    const dietTypes = [
        { id: "vegetarian", label: "Vegetarian", desc: "No meat/fish, dairy allowed" },
        { id: "non-vegetarian", label: "Non-Vegetarian", desc: "Eat all meat, fish, and poultry" },
        { id: "vegan", label: "Vegan", desc: "100% plant-based, no animal products" },
        { id: "eggetarian", label: "Eggetarian", desc: "Vegetarian with eggs allowed" },
        { id: "pescatarian", label: "Pescatarian", desc: "Vegetarian with seafood allowed" },
        { id: "other", label: "Other", desc: "Custom preference or details" }
    ];

    const goals = [
        { id: "loss", label: "Weight Loss", icon: TrendingDown, color: "text-rose-500", bg: "bg-rose-50", border: "hover:border-rose-200" },
        { id: "gain", label: "Weight Gain", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50", border: "hover:border-emerald-200" },
        { id: "muscle", label: "Muscle Gain", icon: Sparkles, color: "text-indigo-500", bg: "bg-indigo-50", border: "hover:border-indigo-200" },
        { id: "fat", label: "Fat Loss", icon: Flame, color: "text-amber-500", bg: "bg-amber-50", border: "hover:border-amber-200" },
        { id: "maintain", label: "Maintain Weight", icon: Minus, color: "text-sky-500", bg: "bg-sky-50", border: "hover:border-sky-200" },
        { id: "improve", label: "Improve Health", icon: Heart, color: "text-pink-500", bg: "bg-pink-50", border: "hover:border-pink-200" }
    ];

    const budgetTiers = [
        { id: "low", label: "Low Budget", desc: "Under ₹3,000 / month", value: 3000 },
        { id: "medium", label: "Medium Budget", desc: "Around ₹10,000 / month", value: 10000 },
        { id: "high", label: "High Budget", desc: "Around ₹35,000 / month", value: 35000 },
        { id: "custom", label: "Specify Custom Amount", desc: "Enter a custom monthly budget", value: "" }
    ];

    const prepTimes = [
        { id: "less-15", label: "Less than 15 mins", icon: Clock },
        { id: "15-30", label: "15–30 minutes", icon: Clock },
        { id: "30-60", label: "30–60 minutes", icon: Clock },
        { id: "more-60", label: "More than 60 mins", icon: Clock }
    ];

    const cookingPrefs = [
        { id: "home", label: "Home-cooked meals", icon: Utensils },
        { id: "restaurant", label: "Restaurant/Takeaway", icon: Coffee },
        { id: "mix", label: "A mix of both", icon: Activity }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 relative">
            {/* Success Success Overlay */}
            {showSuccess && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] animate-in fade-in duration-300">
                    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 max-w-md w-full text-center space-y-6 animate-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto shadow-lg shadow-green-100">
                            <Check size={40} className="animate-bounce" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold text-slate-800">Diet Plan Initialized!</h2>
                            <p className="text-slate-500">
                                Your profile and goals have been fully set up. We've dynamically mapped your calorie budget and meal pricing!
                            </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl flex justify-around text-left">
                            <div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">Calorie Goal</p>
                                <p className="text-lg font-bold text-slate-800">{formData.dailyCalories || 2000} kcal</p>
                            </div>
                            <div className="w-px bg-slate-200" />
                            <div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">Weekly Budget</p>
                                <p className="text-lg font-bold text-slate-800">₹{formData.budget || 2300}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Nutrition & Diet Profile</h1>
                    <p className="text-slate-500">Complete this premium questionnaire to design your customized Indian diet plan.</p>
                </div>
                {step === 5 && (
                    <button
                        onClick={handleSave}
                        className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-3 rounded-2xl hover:bg-green-700 transition-all duration-200 font-bold shadow-lg shadow-green-200 hover:shadow-green-300 hover:scale-[1.02] active:scale-95"
                    >
                        <Check size={20} />
                        Create & Save Plan
                    </button>
                )}
            </div>

            {/* Multi-step progress tracker */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center relative">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 -z-0" />
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-green-500 -translate-y-1/2 transition-all duration-500"
                        style={{ width: `${((step - 1) / 4) * 100}%` }}
                    />
                    {[
                        { num: 1, label: "Info" },
                        { num: 2, label: "Preferences" },
                        { num: 3, label: "Goals" },
                        { num: 4, label: "Lifestyle" },
                        { num: 5, label: "Review" }
                    ].map((s) => (
                        <button
                            key={s.num}
                            onClick={() => s.num < step && setStep(s.num)}
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm z-10 transition-all duration-300 ${
                                step === s.num
                                    ? "bg-green-600 text-white shadow-lg shadow-green-200 ring-4 ring-green-100 scale-110"
                                    : step > s.num
                                    ? "bg-green-500 text-white cursor-pointer"
                                    : "bg-white text-slate-400 border-2 border-slate-100 cursor-not-allowed"
                            }`}
                        >
                            {step > s.num ? <Check size={16} /> : s.num}
                        </button>
                    ))}
                </div>
                <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider mt-4 px-2">
                    <span>Personal Info</span>
                    <span>Diet Details</span>
                    <span>Goals & Health</span>
                    <span>Lifestyle</span>
                    <span>Overview</span>
                </div>
            </div>

            {/* Step Wizard Body (Frosted Glass Container) */}
            <div className="bg-white/80 backdrop-blur-md border border-slate-100 rounded-3xl p-8 shadow-xl min-h-[400px] flex flex-col transition-all duration-300">
                {/* STEP 1: Personal Information */}
                {step === 1 && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <User className="text-green-500" size={22} />
                                Step 1: Personal Information
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">Specify your baseline attributes so we can run our precise Mifflin-St Jeor metabolic logic.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Age, Gender */}
                            <div className="space-y-6">
                                <label className="block space-y-2">
                                    <span className="text-sm font-bold text-slate-700">Age</span>
                                    <input
                                        type="number"
                                        value={formData.age || ""}
                                        placeholder="e.g. 28"
                                        onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                                        className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold"
                                    />
                                </label>

                                <div className="space-y-3">
                                    <span className="text-sm font-bold text-slate-700 block">Gender</span>
                                    <div className="grid grid-cols-3 gap-4">
                                        {["male", "female", "other"].map((g) => (
                                            <button
                                                key={g}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, gender: g })}
                                                className={`p-4 rounded-2xl border-2 font-bold text-center capitalize transition-all duration-200 ${
                                                    formData.gender === g
                                                        ? "border-green-500 bg-green-50 text-green-600 shadow-sm"
                                                        : "border-slate-100 text-slate-500 hover:border-slate-200 bg-slate-50/50"
                                                }`}
                                            >
                                                {g}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <label className="block space-y-2">
                                        <span className="text-sm font-bold text-slate-700">Height (cm)</span>
                                        <input
                                            type="number"
                                            value={formData.height || ""}
                                            placeholder="e.g. 175"
                                            onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
                                            className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold"
                                        />
                                    </label>

                                    <label className="block space-y-2">
                                        <span className="text-sm font-bold text-slate-700">Current Weight (kg)</span>
                                        <input
                                            type="number"
                                            value={formData.weight || ""}
                                            placeholder="e.g. 70"
                                            onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
                                            className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold"
                                        />
                                    </label>
                                </div>

                                <label className="block space-y-2">
                                    <span className="text-sm font-bold text-slate-700">Target Weight (kg)</span>
                                    <input
                                        type="number"
                                        value={formData.targetWeight || ""}
                                        placeholder="e.g. 65"
                                        onChange={(e) => setFormData({ ...formData, targetWeight: Number(e.target.value) })}
                                        className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold"
                                    />
                                </label>
                            </div>

                            {/* Activity Level */}
                            <div className="space-y-4">
                                <span className="text-sm font-bold text-slate-700 block">Activity Level</span>
                                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                                    {activityLevels.map((lvl) => {
                                        const isSelected = formData.activityLevel === lvl.id;
                                        return (
                                            <button
                                                key={lvl.id}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, activityLevel: lvl.id })}
                                                className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 hover:scale-[1.01] ${
                                                    isSelected
                                                        ? "border-green-500 bg-green-50/50"
                                                        : "border-slate-100 hover:border-slate-200"
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                                                        <lvl.icon size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-700 text-sm">{lvl.label}</p>
                                                        <p className="text-xs text-slate-400 mt-0.5">{lvl.desc}</p>
                                                    </div>
                                                </div>
                                                {isSelected && (
                                                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white">
                                                        <Check size={12} />
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 2: Dietary Preferences */}
                {step === 2 && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <Utensils className="text-green-500" size={22} />
                                Step 2: Dietary Preferences
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">Tell us what kind of cuisines and eating habits you follow.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Diet Types */}
                            <div className="space-y-4">
                                <span className="text-sm font-bold text-slate-700 block">Diet Type</span>
                                <div className="grid grid-cols-2 gap-3">
                                    {dietTypes.map((dt) => {
                                        const isSelected = formData.dietType === dt.id;
                                        return (
                                            <button
                                                key={dt.id}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, dietType: dt.id })}
                                                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 hover:scale-[1.01] ${
                                                    isSelected
                                                        ? "border-green-500 bg-green-50/50"
                                                        : "border-slate-100 hover:border-slate-200"
                                                }`}
                                            >
                                                <p className="font-bold text-slate-700 text-sm">{dt.label}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{dt.desc}</p>
                                            </button>
                                        );
                                    })}
                                </div>

                                {formData.dietType === "other" && (
                                    <label className="block space-y-2 animate-in slide-in-from-top-2 duration-300">
                                        <span className="text-xs font-bold text-slate-500">Please Specify Custom Diet</span>
                                        <input
                                            type="text"
                                            value={formData.customDietType || ""}
                                            placeholder="e.g. Keto, Low Carb, Carnivore"
                                            onChange={(e) => setFormData({ ...formData, customDietType: e.target.value })}
                                            className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold"
                                        />
                                    </label>
                                )}
                            </div>

                            {/* Avoided, Allergies, Favorites */}
                            <div className="space-y-4">
                                <label className="block space-y-2">
                                    <span className="text-sm font-bold text-slate-700">Foods you prefer to avoid</span>
                                    <textarea
                                        rows={2}
                                        value={formData.avoidFoods || ""}
                                        placeholder="e.g. Mushroom, Brinjal, White Rice"
                                        onChange={(e) => setFormData({ ...formData, avoidFoods: e.target.value })}
                                        className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold text-sm"
                                    />
                                </label>

                                <label className="block space-y-2">
                                    <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5 text-amber-600">
                                        <AlertTriangle size={16} />
                                        Food Allergies or Intolerances
                                    </span>
                                    <textarea
                                        rows={2}
                                        value={formData.allergies || ""}
                                        placeholder="e.g. Nuts, Dairy/Lactose, Gluten"
                                        onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                                        className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold text-sm"
                                    />
                                </label>

                                <label className="block space-y-2">
                                    <span className="text-sm font-bold text-slate-700">Your favorite foods</span>
                                    <input
                                        type="text"
                                        value={formData.favorites || ""}
                                        placeholder="e.g. Paneer Tikka, Biryani, Dosa"
                                        onChange={(e) => setFormData({ ...formData, favorites: e.target.value })}
                                        className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold text-sm"
                                    />
                                </label>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 3: Goals & Health */}
                {step === 3 && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <Target className="text-green-500" size={22} />
                                Step 3: Health & Target Goals
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">Select your primary targets. Calorie adjustments will scale dynamically.</p>
                        </div>

                        <div className="space-y-6">
                            <span className="text-sm font-bold text-slate-700 block">Primary Goal</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {goals.map((g) => {
                                    const isSelected = formData.goal === g.id;
                                    return (
                                        <button
                                            key={g.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, goal: g.id })}
                                            className={`p-5 rounded-3xl border-2 flex flex-col items-center justify-center text-center gap-3 transition-all duration-200 hover:scale-[1.02] ${g.border} ${
                                                isSelected
                                                    ? `border-green-500 bg-green-50/50`
                                                    : "border-slate-100"
                                            }`}
                                        >
                                            <div className={`p-4 rounded-2xl ${isSelected ? 'bg-green-100 text-green-600' : `${g.bg} ${g.color}`}`}>
                                                <g.icon size={26} />
                                            </div>
                                            <span className="font-bold text-slate-700 text-sm">{g.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <label className="block space-y-2 mt-4">
                                <span className="text-sm font-bold text-slate-700">Medical Conditions or Dietary Restrictions</span>
                                <textarea
                                    rows={3}
                                    value={formData.medicalRestrictions || ""}
                                    placeholder="e.g. Hypertension, Diabetes, Thyroid, or none"
                                    onChange={(e) => setFormData({ ...formData, medicalRestrictions: e.target.value })}
                                    className="w-full p-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold text-sm"
                                />
                            </label>
                        </div>
                    </div>
                )}

                {/* STEP 4: Budget & Lifestyle */}
                {step === 4 && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <Banknote className="text-green-500" size={22} />
                                Step 4: Budget & Lifestyle
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">Tell us about your financial threshold and cooking capacity.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Budgets */}
                            <div className="space-y-4">
                                <span className="text-sm font-bold text-slate-700 block">Monthly Food Budget</span>
                                <div className="grid grid-cols-2 gap-3">
                                    {budgetTiers.map((bt) => {
                                        const isSelected = formData.monthlyBudgetTier === bt.id;
                                        return (
                                            <button
                                                key={bt.id}
                                                type="button"
                                                onClick={() => setFormData({
                                                    ...formData,
                                                    monthlyBudgetTier: bt.id,
                                                    monthlyBudgetAmount: bt.value || formData.monthlyBudgetAmount
                                                })}
                                                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 hover:scale-[1.01] ${
                                                    isSelected
                                                        ? "border-green-500 bg-green-50/50"
                                                        : "border-slate-100 hover:border-slate-200"
                                                }`}
                                            >
                                                <p className="font-bold text-slate-700 text-sm">{bt.label}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{bt.desc}</p>
                                            </button>
                                        );
                                    })}
                                </div>

                                {formData.monthlyBudgetTier === "custom" && (
                                    <label className="block space-y-2 animate-in slide-in-from-top-2 duration-300">
                                        <span className="text-xs font-bold text-slate-500">Custom Monthly Budget (₹)</span>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                                            <input
                                                type="number"
                                                value={formData.monthlyBudgetAmount || ""}
                                                placeholder="e.g. 15000"
                                                onChange={(e) => setFormData({ ...formData, monthlyBudgetAmount: Number(e.target.value) })}
                                                className="w-full pl-8 pr-4 py-4 rounded-2xl bg-slate-50 border-0 focus:ring-2 focus:ring-green-500 transition-all font-semibold"
                                            />
                                        </div>
                                    </label>
                                )}

                                <div className="space-y-2 mt-4">
                                    <span className="text-sm font-bold text-slate-700 block">Meals per day preference</span>
                                    <div className="flex gap-4">
                                        {[2, 3, 4, 5].map((m) => (
                                            <button
                                                key={m}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, mealsPerDay: m })}
                                                className={`flex-1 p-3.5 rounded-xl border-2 font-bold text-center transition-all duration-200 ${
                                                    formData.mealsPerDay === m
                                                        ? "border-green-500 bg-green-50 text-green-600 shadow-sm"
                                                        : "border-slate-100 text-slate-500 hover:border-slate-200 bg-slate-50/50"
                                                }`}
                                            >
                                                {m}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Lifestyle, Prep Time, Cook Preference */}
                            <div className="space-y-5">
                                <div className="space-y-3">
                                    <span className="text-sm font-bold text-slate-700 block">Daily Prep Time Limit</span>
                                    <div className="grid grid-cols-2 gap-3">
                                        {prepTimes.map((pt) => {
                                            const isSelected = formData.prepTime === pt.id;
                                            return (
                                                <button
                                                    key={pt.id}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, prepTime: pt.id })}
                                                    className={`p-3 rounded-2xl border flex items-center gap-2 text-left transition-all duration-200 hover:scale-[1.01] ${
                                                        isSelected
                                                            ? "border-green-500 bg-green-50/50 text-green-600 font-bold"
                                                            : "border-slate-100 hover:border-slate-200 text-slate-500 text-sm"
                                                    }`}
                                                >
                                                    <pt.icon size={16} />
                                                    <span className="text-xs font-semibold">{pt.label}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <span className="text-sm font-bold text-slate-700 block">Preferred Cooking Preference</span>
                                    <div className="space-y-2">
                                        {cookingPrefs.map((cp) => {
                                            const isSelected = formData.cookingPreference === cp.id;
                                            return (
                                                <button
                                                    key={cp.id}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, cookingPreference: cp.id })}
                                                    className={`w-full p-4 border rounded-2xl flex items-center justify-between text-left transition-all duration-200 ${
                                                        isSelected
                                                            ? "border-green-500 bg-green-50/50 text-green-600 font-bold"
                                                            : "border-slate-100 hover:border-slate-200 text-slate-600 text-sm"
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <cp.icon size={18} />
                                                        <span className="font-semibold">{cp.label}</span>
                                                    </div>
                                                    {isSelected && <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 5: Review & Save */}
                {step === 5 && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <Sparkles className="text-green-500" size={22} />
                                Step 5: Review & Submit
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">Review your summary stats before building your personalized Indian diet plan.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Summary metrics card */}
                            <div className="md:col-span-2 bg-slate-50 p-6 rounded-3xl space-y-4 border border-slate-100">
                                <h3 className="font-bold text-slate-800 text-base">Profile Overview</h3>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">Basic Info</p>
                                        <p className="font-bold text-slate-700 mt-1">
                                            {formData.age} yrs | {formData.gender} | {formData.height} cm
                                        </p>
                                    </div>
                                    <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">Weight Targets</p>
                                        <p className="font-bold text-slate-700 mt-1">
                                            {formData.weight} kg → {formData.targetWeight} kg
                                        </p>
                                    </div>
                                    <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">Dietary Type</p>
                                        <p className="font-bold text-slate-700 mt-1 capitalize">
                                            {formData.dietType === 'other' ? formData.customDietType : formData.dietType}
                                        </p>
                                    </div>
                                    <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">Lifestyle</p>
                                        <p className="font-bold text-slate-700 mt-1 capitalize text-xs">
                                            {formData.activityLevel} Active | {formData.mealsPerDay} meals
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4 mt-6">
                                    <label className="block space-y-2">
                                        <span className="text-sm font-bold text-slate-700">Describe a typical day's meals and snacks</span>
                                        <textarea
                                            rows={2}
                                            value={formData.typicalDayMeals || ""}
                                            placeholder="e.g. Tea & Rusk for breakfast, Dal-Roti for lunch, Biscuits & Chai in evening, Rice-Subzi for dinner"
                                            onChange={(e) => setFormData({ ...formData, typicalDayMeals: e.target.value })}
                                            className="w-full p-4 rounded-2xl bg-white border-slate-200 border focus:ring-2 focus:ring-green-500 transition-all font-semibold text-xs"
                                        />
                                    </label>

                                    <label className="block space-y-2">
                                        <span className="text-sm font-bold text-slate-700">Any other details or custom requests?</span>
                                        <input
                                            type="text"
                                            value={formData.additionalNotes || ""}
                                            placeholder="e.g. Prefers high protein, avoids garlic/onion, etc."
                                            onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                                            className="w-full p-4 rounded-2xl bg-white border-slate-200 border focus:ring-2 focus:ring-green-500 transition-all font-semibold text-xs"
                                        />
                                    </label>
                                </div>
                            </div>

                            {/* Estimated metabolic metrics display */}
                            <div className="space-y-6 flex flex-col justify-between">
                                <div className="bg-green-600 rounded-3xl p-6 text-white shadow-xl shadow-green-100 space-y-6">
                                    <h3 className="font-bold text-lg leading-tight flex items-center gap-2 border-b border-green-500 pb-3">
                                        <Sparkles size={20} />
                                        Metabolic Projection
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[10px] text-green-100 font-bold uppercase tracking-widest">Est. Daily Calorie Goal</p>
                                            <div className="flex items-baseline gap-1 mt-1">
                                                <Flame className="text-amber-300 animate-pulse" size={24} />
                                                {/* Precalculate dynamic projection based on current inputs before saving */}
                                                <span className="text-3xl font-bold tracking-tight">
                                                    {(() => {
                                                        // Mifflin-St Jeor dry run
                                                        let bmrVal = 10 * (formData.weight || 70) + 6.25 * (formData.height || 170) - 5 * (formData.age || 25);
                                                        bmrVal += formData.gender === "female" ? -161 : formData.gender === "male" ? 5 : -78;
                                                        let multVal = 1.2;
                                                        if (formData.activityLevel === "lightly") multVal = 1.375;
                                                        else if (formData.activityLevel === "moderately") multVal = 1.55;
                                                        else if (formData.activityLevel === "very") multVal = 1.725;
                                                        else if (formData.activityLevel === "athlete") multVal = 1.9;

                                                        let targetCal = bmrVal * multVal;
                                                        if (formData.goal === "loss" || formData.goal === "fat") targetCal -= 500;
                                                        else if (formData.goal === "gain" || formData.goal === "muscle") targetCal += 400;

                                                        return Math.max(1200, Math.round(targetCal));
                                                    })()}
                                                </span>
                                                <span className="text-xs text-green-200 font-bold">kcal/day</span>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[10px] text-green-100 font-bold uppercase tracking-widest">Est. Weekly Plan Budget</p>
                                            <div className="flex items-baseline gap-1 mt-1">
                                                <Banknote className="text-green-200" size={24} />
                                                <span className="text-3xl font-bold tracking-tight">
                                                    ₹{(() => {
                                                        const tier = formData.monthlyBudgetTier || "medium";
                                                        if (tier === "low") return 700;
                                                        if (tier === "medium") return 2300;
                                                        if (tier === "high") return 8000;
                                                        return Math.round((formData.monthlyBudgetAmount || 10000) / 4.3);
                                                    })()}
                                                </span>
                                                <span className="text-xs text-green-200 font-bold">/week</span>
                                            </div>
                                            <p className="text-[10px] text-green-200/80 mt-1 italic">
                                                Based on a monthly budget of ₹{(formData.monthlyBudgetTier === 'custom' ? formData.monthlyBudgetAmount : (formData.monthlyBudgetTier === 'low' ? 3000 : (formData.monthlyBudgetTier === 'high' ? 35000 : 10000))).toLocaleString('en-IN')}.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={handleSave}
                                    className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-green-100 hover:bg-green-700 transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
                                >
                                    <Check size={20} />
                                    Confirm & Create Plan
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer Controls */}
                <div className="flex justify-between items-center border-t border-slate-100 pt-6 mt-auto">
                    <button
                        type="button"
                        onClick={prevStep}
                        disabled={step === 1}
                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
                            step === 1
                                ? "text-slate-300 border border-slate-100 cursor-not-allowed"
                                : "text-slate-600 border border-slate-200 hover:bg-slate-50 active:scale-95"
                        }`}
                    >
                        <ArrowLeft size={18} />
                        Previous
                    </button>
                    {step < 5 ? (
                        <button
                            type="button"
                            onClick={nextStep}
                            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-slate-100"
                        >
                            Next Step
                            <ArrowRight size={18} />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSave}
                            className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-green-700 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-green-100"
                        >
                            Create Plan
                            <Check size={18} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
