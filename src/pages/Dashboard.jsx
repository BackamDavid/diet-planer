import { useDiet } from "../context/DietContext";
import {
  Scale,
  Banknote,
  TrendingUp,
  ChevronRight,
  Calendar,
  Flame
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { dietData } = useDiet();

  const cards = [
    {
      title: "Current Weight",
      value: `${dietData.weight} kg`,
      target: `Target: ${dietData.targetWeight} kg`,
      icon: Scale,
      color: "bg-blue-500",
      trend: dietData.weight > dietData.targetWeight ? "Need to lose" : "Keep going"
    },
    {
      title: "Weekly Budget",
      value: `₹${dietData.budget}`,
      target: "Remains: ₹45.00",
      icon: Banknote,
      color: "bg-green-500",
      trend: "On track"
    },
    {
      title: "Daily Calories",
      value: `${dietData.dailyCalories} kcal`,
      target: "Goal: 1800 kcal",
      icon: Flame,
      color: "bg-orange-500",
      trend: "500 left"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back! Here's your overview.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
            <Calendar size={20} />
          </div>
          <div className="pr-4">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Today</p>
            <p className="text-sm font-bold text-slate-700">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 ${card.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                <card.icon size={24} />
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-500 uppercase tracking-tight">
                {card.trend}
              </span>
            </div>
            <h3 className="text-slate-500 font-medium mb-1">{card.title}</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{card.value}</span>
            </div>
            <p className="text-sm text-slate-400 mt-2 font-medium">{card.target}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart Mock */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-800">Weight Progress</h3>
            <Link to="/analytics" className="text-green-500 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View Analytics <ChevronRight size={16} />
            </Link>
          </div>

          <div className="h-48 flex items-end justify-between gap-2 px-4">
            {[40, 65, 55, 80, 60, 90, 75].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3">
                <div
                  className="w-full bg-slate-50 rounded-t-xl relative overflow-hidden group"
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute inset-x-0 bottom-0 bg-green-500 h-0 group-hover:h-full transition-all duration-500 opacity-20" />
                  {i === 6 && <div className="absolute inset-x-0 bottom-0 bg-green-500 h-full" />}
                </div>
                <span className="text-xs font-bold text-slate-400">Day {i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-green-600 rounded-3xl p-8 text-white shadow-xl shadow-green-200 relative overflow-hidden">
          <div className="relative z-10">
            <TrendingUp size={40} className="mb-6 opacity-80" />
            <h3 className="text-2xl font-bold mb-4 leading-tight">Your Goal is within reach!</h3>
            <p className="text-green-100 mb-8 leading-relaxed opacity-90">
              Based on your budget of ₹{dietData.budget}, we suggest focusing on high-protein, low-cost Indian options like Eggs, Moong Dal Sprouts, and Dalia.
            </p>
            <Link
              to="/diet-plan"
              className="inline-flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-2xl font-bold hover:bg-green-50 transition-colors shadow-lg"
            >
              View Diet Plan
              <ChevronRight size={18} />
            </Link>
          </div>
          {/* Abstract shapes */}
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-green-500 rounded-full opacity-20 blur-2xl" />
          <div className="absolute -left-8 -top-8 w-40 h-40 bg-green-400 rounded-full opacity-10 blur-2xl" />
        </div>
      </div>
    </div>
  );
}