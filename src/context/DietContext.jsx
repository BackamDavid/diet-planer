import { createContext, useContext, useState, useEffect } from "react";

const DietContext = createContext();

const calculateCaloriesAndBudget = (data) => {
    // 1. Calculate Calorie Target (Mifflin-St Jeor Equation)
    const weight = Number(data.weight) || 70;
    const height = Number(data.height) || 170;
    const age = Number(data.age) || 25;
    const gender = data.gender || "male";
    const activityLevel = data.activityLevel || "moderately";
    const goal = data.goal || "loss";

    // Base BMR
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    if (gender === "male") {
        bmr += 5;
    } else if (gender === "female") {
        bmr -= 161;
    } else {
        // Neutral BMR average
        bmr -= 78;
    }

    // Activity Multiplier
    let multiplier = 1.2; // Sedentary
    if (activityLevel === "lightly") multiplier = 1.375;
    else if (activityLevel === "moderately") multiplier = 1.55;
    else if (activityLevel === "very") multiplier = 1.725;
    else if (activityLevel === "athlete") multiplier = 1.9;

    const tdee = bmr * multiplier;

    // Goal Adjustments
    let dailyCalories = tdee;
    if (goal === "loss" || goal === "fat") {
        dailyCalories = tdee - 500;
    } else if (goal === "gain" || goal === "muscle") {
        dailyCalories = tdee + 400;
    }

    // Safe ceiling & floor limits
    dailyCalories = Math.max(1200, Math.min(4500, Math.round(dailyCalories)));

    // 2. Calculate Weekly Budget
    let weeklyBudget = 2300; // Default Standard/Medium weekly budget
    const monthlyBudgetTier = data.monthlyBudgetTier || "medium";
    const monthlyBudgetAmount = Number(data.monthlyBudgetAmount) || 10000;

    if (monthlyBudgetTier === "low") {
        weeklyBudget = 700; // ~₹3000 monthly
    } else if (monthlyBudgetTier === "medium") {
        weeklyBudget = 2300; // ~₹10000 monthly
    } else if (monthlyBudgetTier === "high") {
        weeklyBudget = 8000; // ~₹35000 monthly
    } else if (monthlyBudgetTier === "custom") {
        weeklyBudget = Math.round(monthlyBudgetAmount / 4.3);
    }

    // Safety guards for weekly budget
    weeklyBudget = Math.max(200, Math.min(50000, weeklyBudget));

    return {
        ...data,
        dailyCalories,
        budget: weeklyBudget
    };
};

export const DietProvider = ({ children }) => {
    const [dietData, setDietData] = useState(() => {
        const saved = localStorage.getItem("dietData");
        if (saved) return JSON.parse(saved);

        const initialDefaults = {
            age: 28,
            gender: "male",
            height: 175,
            weight: 72.5, // slightly above target to show starting progress
            targetWeight: 68,
            activityLevel: "moderately",
            dietType: "vegetarian",
            customDietType: "",
            avoidFoods: "",
            allergies: "",
            favorites: "",
            goal: "loss",
            medicalRestrictions: "",
            monthlyBudgetTier: "medium",
            monthlyBudgetAmount: 10000,
            mealsPerDay: 5,
            prepTime: "30-60",
            cookingPreference: "mix",
            typicalDayMeals: "",
            additionalNotes: "",
            plan: [],
            logs: [
                { date: "2026-05-26", weight: 72.5, calories: 2300, protein: 135, water: 2.8, sleep: 7.5, workout: "Strength", budgetSpent: 120 },
                { date: "2026-05-27", weight: 72.2, calories: 2150, protein: 140, water: 3.2, sleep: 8.0, workout: "Cardio", budgetSpent: 80 },
                { date: "2026-05-28", weight: 71.9, calories: 2400, protein: 145, water: 3.0, sleep: 7.0, workout: "Strength", budgetSpent: 150 },
                { date: "2026-05-29", weight: 71.8, calories: 1950, protein: 110, water: 2.5, sleep: 6.5, workout: "Rest", budgetSpent: 40 },
                { date: "2026-05-30", weight: 71.5, calories: 2200, protein: 150, water: 3.5, sleep: 7.8, workout: "Strength", budgetSpent: 200 },
                { date: "2026-05-31", weight: 71.2, calories: 2100, protein: 138, water: 3.0, sleep: 8.2, workout: "Strength", budgetSpent: 90 },
                { date: "2026-06-01", weight: 70.8, calories: 2250, protein: 142, water: 3.4, sleep: 7.5, workout: "Cardio", budgetSpent: 110 },
            ]
        };
        return calculateCaloriesAndBudget(initialDefaults);
    });

    useEffect(() => {
        localStorage.setItem("dietData", JSON.stringify(dietData));
    }, [dietData]);

    const updateDietData = (newData) => {
        setDietData(prev => {
            const merged = { ...prev, ...newData };
            return calculateCaloriesAndBudget(merged);
        });
    };

    const addLogEntry = (entry) => {
        setDietData(prev => {
            const currentLogs = prev.logs || [];
            // Remove duplicate date if present
            const filteredLogs = currentLogs.filter(log => log.date !== entry.date);
            const newLogs = [...filteredLogs, entry].sort((a, b) => new Date(a.date) - new Date(b.date));
            
            // Also update current weight to latest logged weight if logged today
            const latestWeight = entry.weight ? Number(entry.weight) : prev.weight;

            return calculateCaloriesAndBudget({
                ...prev,
                weight: latestWeight,
                logs: newLogs
            });
        });
    };

    const deleteLogEntry = (date) => {
        setDietData(prev => {
            const currentLogs = prev.logs || [];
            const newLogs = currentLogs.filter(log => log.date !== date);
            return {
                ...prev,
                logs: newLogs
            };
        });
    };

    return (
        <DietContext.Provider value={{ dietData, updateDietData, addLogEntry, deleteLogEntry }}>
            {children}
        </DietContext.Provider>
    );
};

export const useDiet = () => useContext(DietContext);

