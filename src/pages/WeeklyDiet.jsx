import { useState } from "react";
import { useDiet } from "../context/DietContext";
import {
    Coffee, Sun, Moon, ShoppingCart, Banknote, Clock,
    Droplets, Zap, Apple, Leaf, ChevronDown, ChevronUp,
    AlertTriangle, Lightbulb, Check, Dumbbell, Flame,
    TrendingUp, Activity, Target, Star, Award, Heart, Pill
} from "lucide-react";

// ─── GYM MEAL DATABASE ────────────────────────────────────────────────────────
// 6-meal structure: Wake-up | Pre-workout | Post-workout | Lunch | Evening | Dinner
// Protein targets: 2.0–2.2g per kg bodyweight
const gymPlans = {
    economy: [
        {
            day: "Monday",
            focus: "Push Day (Chest · Shoulders · Triceps)",
            focusColor: "bg-red-50 text-red-600 border-red-200",
            meals: [
                {
                    type: "Wake-Up Meal",
                    timing: "6:00 AM · 15 min after waking",
                    name: "Overnight Soaked Almonds (10) + 1 Banana + Warm Lemon Water",
                    portion: "10 almonds + 1 medium banana + 250ml warm water with ½ lemon",
                    kcal: 200, protein: 5, carbs: 38, fat: 7, cost: 15,
                    why: "Kickstarts metabolism, replenishes liver glycogen used overnight. Almonds provide healthy fats for slow-release energy.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Pre-Workout",
                    timing: "7:00 AM · 45–60 min before gym",
                    name: "Banana Oat Protein Shake + Whole Wheat Toast",
                    portion: "1 banana + 50g oats + 25g whey/soy protein + 200ml milk + 2 toast slices",
                    kcal: 520, protein: 38, carbs: 72, fat: 6, cost: 65,
                    why: "Fast carbs from banana + complex oat carbs = sustained gym energy. Pre-workout protein primes muscle protein synthesis during training.",
                    vegSafe: true, veganSafe: false, veganAlt: "Use soy/pea protein + almond milk + oats"
                },
                {
                    type: "Post-Workout",
                    timing: "9:30 AM · Within 30 min of training",
                    name: "Paneer Bhurji (3 eggs / 150g paneer) + 2 Whole Wheat Roti",
                    portion: "3 eggs or 150g paneer + 2 roti + 1 tsp ghee",
                    kcal: 540, protein: 45, carbs: 48, fat: 16, cost: 90,
                    why: "The anabolic window: high leucine-rich protein (eggs/paneer) + fast carbs (roti) rapidly restores glycogen and triggers muscle protein synthesis.",
                    vegSafe: true, veganSafe: false, veganAlt: "150g firm tofu bhurji + 2 multigrain roti"
                },
                {
                    type: "Lunch",
                    timing: "1:00 PM",
                    name: "Dal Makhani + Brown Rice + Cucumber Raita + Green Salad",
                    portion: "1.5 cups dal + 1 cup brown rice + 150ml raita + 100g salad",
                    kcal: 620, protein: 28, carbs: 85, fat: 14, cost: 90,
                    why: "Black lentils are one of the richest plant protein sources. Combined with brown rice creates a complete amino acid profile. Curd aids gut health.",
                    vegSafe: true, veganSafe: false, veganAlt: "Coconut curd raita"
                },
                {
                    type: "Evening Snack",
                    timing: "4:30 PM",
                    name: "Boiled Chana (Chickpea) Chaat + 250ml Chaach (Buttermilk)",
                    portion: "1 cup boiled chana + spices + 250ml chaach",
                    kcal: 280, protein: 18, carbs: 38, fat: 4, cost: 30,
                    why: "Chickpeas deliver 18g plant protein + high fiber to keep you full. Chaach replenishes electrolytes, aids digestion, and has probiotics.",
                    vegSafe: true, veganSafe: false, veganAlt: "Chaach → coconut water with pink salt"
                },
                {
                    type: "Dinner",
                    timing: "8:00 PM",
                    name: "Grilled Chicken Curry / Soya Kheema Masala + 2 Roti + Palak Sabzi",
                    portion: "200g chicken or soya kheema + 2 roti + 150g palak sabzi",
                    kcal: 580, protein: 50, carbs: 42, fat: 15, cost: 110,
                    why: "Casein-rich slow-digesting protein before sleep supports overnight muscle repair (anabolic overnight effect). Palak = iron for blood oxygen during workouts.",
                    vegSafe: false, veganSafe: false, vegAlt: "Soya kheema masala", veganAlt: "Soya kheema + palak sabzi"
                }
            ]
        },
        {
            day: "Tuesday",
            focus: "Pull Day (Back · Biceps)",
            focusColor: "bg-blue-50 text-blue-600 border-blue-200",
            meals: [
                {
                    type: "Wake-Up Meal",
                    timing: "6:00 AM",
                    name: "Soaked Raisins (15) + 2 Walnuts + Warm Ginger Water",
                    portion: "15 raisins + 2 walnuts + 250ml warm ginger water",
                    kcal: 160, protein: 3, carbs: 26, fat: 6, cost: 12,
                    why: "Raisins provide instant glucose after overnight fast. Walnuts deliver omega-3 ALA that reduces exercise-induced inflammation.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Pre-Workout",
                    timing: "7:00 AM",
                    name: "Moong Dal Cheela (3 pcs) + Peanut Butter (1 tbsp) + Black Coffee",
                    portion: "3 cheela + 1 tbsp peanut butter + 1 cup black coffee",
                    kcal: 430, protein: 28, carbs: 52, fat: 12, cost: 50,
                    why: "Cheela = high protein veggie pancake. PB adds healthy fats for longer gym session energy. Caffeine from coffee improves strength output by ~5-7%.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Post-Workout",
                    timing: "9:30 AM",
                    name: "Egg White Omelette (5 whites) / Tofu Scramble + Brown Rice Upma",
                    portion: "5 egg whites or 120g tofu + 1 cup brown rice upma",
                    kcal: 480, protein: 42, carbs: 55, fat: 7, cost: 70,
                    why: "Egg whites = pure leucine-rich protein with zero fat, maximizing post-workout nitrogen balance. Rice upma restores muscle glycogen rapidly.",
                    vegSafe: false, veganSafe: false, vegAlt: "Tofu scramble", veganAlt: "Tofu scramble + brown rice upma"
                },
                {
                    type: "Lunch",
                    timing: "1:00 PM",
                    name: "Rajma Masala + 1 Cup Brown Rice + Cucumber-Tomato Salad",
                    portion: "1.5 cups rajma + 1 cup brown rice + 150g salad",
                    kcal: 590, protein: 25, carbs: 92, fat: 7, cost: 75,
                    why: "Kidney beans + rice = complementary amino acid pairs for maximum protein utilization. High fiber controls insulin spikes after a training session.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Evening Snack",
                    timing: "4:30 PM",
                    name: "Curd (Thick Dahi) with Banana + Flaxseeds + Jaggery",
                    portion: "200g thick curd + 1 banana + 1 tsp flaxseeds + 1 tsp jaggery",
                    kcal: 290, protein: 14, carbs: 44, fat: 5, cost: 25,
                    why: "Greek-style thick curd = casein protein for slow release. Banana carbs + jaggery iron support recovery. Flaxseeds = omega-3 anti-inflammatory.",
                    vegSafe: true, veganSafe: false, veganAlt: "Soy curd + banana + flaxseeds"
                },
                {
                    type: "Dinner",
                    timing: "8:00 PM",
                    name: "Tuna / Paneer Tikka Masala + 2 Multigrain Roti + Methi Sabzi",
                    portion: "200g tuna or 150g paneer + 2 roti + 150g methi sabzi",
                    kcal: 560, protein: 48, carbs: 40, fat: 16, cost: 120,
                    why: "Tuna = highest protein-per-calorie fish. Paneer provides casein. Methi has fenugreek compounds that enhance testosterone and insulin sensitivity.",
                    vegSafe: false, veganSafe: false, vegAlt: "Paneer tikka masala", veganAlt: "Tofu tikka + methi sabzi"
                }
            ]
        },
        {
            day: "Wednesday",
            focus: "Leg Day (Quads · Hamstrings · Calves · Glutes)",
            focusColor: "bg-purple-50 text-purple-600 border-purple-200",
            meals: [
                {
                    type: "Wake-Up Meal",
                    timing: "6:00 AM",
                    name: "2 Dates + Handful Groundnuts + Warm Turmeric Water",
                    portion: "2 medjool dates + 25g groundnuts + 250ml turmeric water",
                    kcal: 220, protein: 6, carbs: 32, fat: 9, cost: 14,
                    why: "Dates spike glucose for high-intensity leg day. Groundnuts = protein + healthy fats. Turmeric reduces DOMS (Delayed Onset Muscle Soreness).",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Pre-Workout",
                    timing: "7:00 AM",
                    name: "Besan Chilla (2 pcs) + Boiled Sweet Potato + Black Coffee",
                    portion: "2 besan chilla + 1 medium sweet potato + coffee",
                    kcal: 480, protein: 22, carbs: 68, fat: 9, cost: 45,
                    why: "Leg day demands the highest calorie burn. Extra complex carbs from sweet potato fuel squats and deadlifts. Besan protein prevents muscle catabolism.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Post-Workout",
                    timing: "9:30 AM",
                    name: "Whey/Soy Protein Shake + 2 Bananas + Handful Raisins",
                    portion: "30g whey or soy protein + 2 bananas + 20g raisins + water/milk",
                    kcal: 500, protein: 35, carbs: 78, fat: 4, cost: 80,
                    why: "Leg day depletes muscle glycogen massively. High-GI banana + raisins restore it fast. Protein shake ensures immediate amino acid availability post heavy lifting.",
                    vegSafe: true, veganSafe: false, veganAlt: "Soy/pea protein + plant milk"
                },
                {
                    type: "Lunch",
                    timing: "1:00 PM",
                    name: "Chicken Keema / Soya Kheema Pulao + Raita + Green Salad",
                    portion: "1.5 cups keema pulao + 150ml raita + large salad",
                    kcal: 680, protein: 48, carbs: 72, fat: 18, cost: 130,
                    why: "Complete meal with all macros after the hardest training day. High protein for quad and glute repair. Raita = probiotics, cooling for gut.",
                    vegSafe: false, veganSafe: false, vegAlt: "Soya Kheema Pulao", veganAlt: "Soya kheema + coconut raita"
                },
                {
                    type: "Evening Snack",
                    timing: "4:30 PM",
                    name: "Makhana (Fox Nuts) Stir-Fried + Green Tea",
                    portion: "50g makhana + 1 cup green tea",
                    kcal: 190, protein: 8, carbs: 28, fat: 4, cost: 25,
                    why: "Makhana = low-fat, high-protein gym snack with kaempferol that fights inflammation. Green tea EGCG boosts fat oxidation post leg day.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Dinner",
                    timing: "8:00 PM",
                    name: "Egg Curry / Paneer Kali Mirch + 2 Roti + Broccoli/Gobhi Sabzi",
                    portion: "3 eggs or 150g paneer + 2 roti + 150g broccoli sabzi",
                    kcal: 550, protein: 42, carbs: 44, fat: 18, cost: 100,
                    why: "Black pepper enhances curcumin absorption and has piperine that boosts nutrient absorption by 20%. Broccoli contains sulforaphane for muscle recovery.",
                    vegSafe: false, veganSafe: false, vegAlt: "Paneer kali mirch", veganAlt: "Tofu kali mirch + broccoli sabzi"
                }
            ]
        },
        {
            day: "Thursday",
            focus: "Active Recovery Day",
            focusColor: "bg-emerald-50 text-emerald-600 border-emerald-200",
            meals: [
                {
                    type: "Wake-Up Meal",
                    timing: "7:00 AM",
                    name: "Amla (Indian Gooseberry) Juice + Soaked Almonds (8)",
                    portion: "100ml amla juice + 8 almonds",
                    kcal: 130, protein: 4, carbs: 18, fat: 6, cost: 10,
                    why: "Rest day: reduce carbs, boost micronutrients. Amla = highest natural vitamin C source (20x more than oranges), critical for collagen synthesis and recovery.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Breakfast",
                    timing: "8:30 AM",
                    name: "Masala Oat Upma with Mixed Vegetables + Boiled Eggs / Paneer",
                    portion: "1.5 cups oat upma + 2 eggs or 100g paneer + 200ml chaach",
                    kcal: 490, protein: 32, carbs: 55, fat: 14, cost: 80,
                    why: "Active rest day: moderate carbs for glycogen top-up. Beta-glucan in oats reduces cortisol (stress hormone that breaks down muscle on rest days).",
                    vegSafe: true, veganSafe: false, veganAlt: "Paneer or tofu + oat upma"
                },
                {
                    type: "Lunch",
                    timing: "1:00 PM",
                    name: "Palak Dal + Brown Rice + Mixed Veg Raita",
                    portion: "1.5 cups palak dal + 1 cup brown rice + 150ml raita",
                    kcal: 530, protein: 24, carbs: 80, fat: 10, cost: 75,
                    why: "Spinach + lentils = iron + protein combo that rebuilds hemoglobin for next workout. Brown rice complex carbs refuel without fat gain on rest day.",
                    vegSafe: true, veganSafe: false, veganAlt: "Coconut milk raita"
                },
                {
                    type: "Evening Snack",
                    timing: "5:00 PM",
                    name: "Mixed Sprouts Salad + 250ml Turmeric-Ginger Milk",
                    portion: "1 cup sprouts + 250ml turmeric milk with pepper",
                    kcal: 250, protein: 15, carbs: 30, fat: 6, cost: 30,
                    why: "Sprouts are enzymatically active and provide bioavailable protein. Golden milk: curcumin + piperine is the most powerful natural anti-inflammatory stack.",
                    vegSafe: true, veganSafe: false, veganAlt: "Golden almond milk"
                },
                {
                    type: "Dinner",
                    timing: "7:30 PM",
                    name: "Grilled Fish / Tofu + Stir-Fried Vegetables + 1 Roti",
                    portion: "200g fish or 150g tofu + 150g stir-fried veg + 1 roti",
                    kcal: 420, protein: 40, carbs: 28, fat: 13, cost: 110,
                    why: "Low-carb dinner on rest day helps body burn stored fat overnight. High protein preserves muscle. Omega-3 from fish = #1 muscle recovery nutrient.",
                    vegSafe: false, veganSafe: false, vegAlt: "Grilled tofu with stir-fry", veganAlt: "Tofu + vegetable stir-fry"
                }
            ]
        },
        {
            day: "Friday",
            focus: "Chest & Core Day",
            focusColor: "bg-orange-50 text-orange-600 border-orange-200",
            meals: [
                {
                    type: "Wake-Up Meal",
                    timing: "6:00 AM",
                    name: "Kiwi / Papaya + Soaked Sabja (Basil) Seeds in Water",
                    portion: "1 kiwi or 150g papaya + 250ml sabja seed water",
                    kcal: 110, protein: 2, carbs: 22, fat: 2, cost: 15,
                    why: "Vitamin C from kiwi increases non-heme iron absorption from plant foods. Sabja seeds = natural electrolytes + omega-3 for heart and muscle health.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Pre-Workout",
                    timing: "7:00 AM",
                    name: "Peanut Butter Oat Balls (3 pcs) + 1 Banana + Black Coffee",
                    portion: "3 energy balls + 1 banana + 1 cup black coffee",
                    kcal: 450, protein: 20, carbs: 60, fat: 14, cost: 55,
                    why: "Energy balls = slow-burn pre-workout fuel. Caffeine 60 min before training boosts bench press by up to 5% due to enhanced neuromuscular activation.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Post-Workout",
                    timing: "9:30 AM",
                    name: "Protein Pancakes (Besan + Egg / Soy Protein) + Honey",
                    portion: "3 protein pancakes + 1 tbsp honey + 200ml milk",
                    kcal: 510, protein: 40, carbs: 58, fat: 10, cost: 75,
                    why: "Honey = natural glucose for glycogen replenishment. Chickpea/egg pancakes deliver complete amino acids. Perfect high-protein, moderate-carb post-workout.",
                    vegSafe: true, veganSafe: false, veganAlt: "Soy protein + plant milk pancakes"
                },
                {
                    type: "Lunch",
                    timing: "1:00 PM",
                    name: "Chole Masala + 2 Whole Wheat Paratha + Onion-Tomato Salad",
                    portion: "1.5 cups chole + 2 paratha + 150g salad",
                    kcal: 660, protein: 26, carbs: 90, fat: 18, cost: 85,
                    why: "Chickpeas are among the best plant protein + fiber combos. Fiber slows glucose absorption preventing afternoon energy crashes on double training days.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Evening Snack",
                    timing: "4:30 PM",
                    name: "Roasted Groundnuts + 1 Boiled Egg / Edamame + Jeera Nimbu Pani",
                    portion: "30g groundnuts + 1 egg or 50g edamame + 300ml nimbu pani",
                    kcal: 240, protein: 16, carbs: 20, fat: 12, cost: 20,
                    why: "Groundnuts provide arginine that boosts nitric oxide for better blood flow. Nimbu pani = natural electrolyte drink with vitamin C for recovery.",
                    vegSafe: false, veganSafe: false, vegAlt: "Edamame instead of egg", veganAlt: "Edamame + nimbu pani"
                },
                {
                    type: "Dinner",
                    timing: "8:00 PM",
                    name: "Chicken Tikka / Paneer Tikka + Dal Tadka + 1 Roti",
                    portion: "200g tikka + 1 cup dal + 1 roti",
                    kcal: 570, protein: 52, carbs: 38, fat: 18, cost: 140,
                    why: "Yogurt-marinated tikka = pre-digested protein with easier amino acid uptake. Dal adds extra plant protein. Lower roti count = controlled night carbs.",
                    vegSafe: false, veganSafe: false, vegAlt: "Paneer tikka", veganAlt: "Tofu tikka + dal"
                }
            ]
        },
        {
            day: "Saturday",
            focus: "Full Body / Compound Movements",
            focusColor: "bg-rose-50 text-rose-600 border-rose-200",
            meals: [
                {
                    type: "Wake-Up Meal",
                    timing: "6:00 AM",
                    name: "Beetroot + Carrot Juice + 10 Soaked Almonds",
                    portion: "200ml juice + 10 almonds",
                    kcal: 180, protein: 5, carbs: 28, fat: 7, cost: 20,
                    why: "Beetroot is scientifically proven to boost VO2 max, reduce oxygen cost of exercise, and improve endurance by up to 16%. Ideal before a full-body session.",
                    vegSafe: true, veganSafe: true
                },
                {
                    type: "Pre-Workout",
                    timing: "7:00 AM",
                    name: "Oats (cooked) with Whey / Soy Protein + Milk + Nut Butter",
                    portion: "60g oats + 25g protein + 250ml milk + 1 tbsp nut butter",
                    kcal: 560, protein: 42, carbs: 65, fat: 14, cost: 80,
                    why: "Largest pre-workout meal for the hardest training day. 42g protein + 65g carbs = maximum anabolic response during compound movements like squats, deadlifts, rows.",
                    vegSafe: true, veganSafe: false, veganAlt: "Plant protein + oat milk"
                },
                {
                    type: "Post-Workout",
                    timing: "10:30 AM",
                    name: "4 Egg Whites + 1 Whole Egg Omelette / Paneer Bhurji + 2 Brown Rice Roti",
                    portion: "4 whites + 1 whole egg or 150g paneer + 2 roti",
                    kcal: 520, protein: 44, carbs: 50, fat: 12, cost: 95,
                    why: "Full body sessions demand the most repair. Leucine from eggs triggers mTOR pathway (muscle building signal). Brown rice roti = complex carb glycogen reload.",
                    vegSafe: false, veganSafe: false, vegAlt: "Paneer bhurji + 2 roti", veganAlt: "Tofu bhurji + 2 multigrain roti"
                },
                {
                    type: "Lunch",
                    timing: "2:00 PM",
                    name: "Mutton Rogan Josh / Soya Chunk Curry + Jeera Rice + Boondi Raita",
                    portion: "200g curry + 1.5 cups rice + 150ml raita",
                    kcal: 780, protein: 52, carbs: 82, fat: 22, cost: 180,
                    why: "Post full-body workout: highest calorie meal of the week. Mutton provides creatine, zinc, B12 for muscle anabolism. Soya = complete vegetarian protein.",
                    vegSafe: false, veganSafe: false, vegAlt: "Soya chunk curry", veganAlt: "Soya + coconut raita"
                },
                {
                    type: "Evening Snack",
                    timing: "5:00 PM",
                    name: "Greek Yogurt / Soy Curd Parfait with Fruits + Pumpkin Seeds",
                    portion: "200g curd + 100g mixed fruits + 1 tbsp pumpkin seeds",
                    kcal: 280, protein: 18, carbs: 35, fat: 8, cost: 40,
                    why: "Pumpkin seeds = highest zinc content per serving among seeds. Zinc is critical for testosterone production and immune function in heavy lifters.",
                    vegSafe: true, veganSafe: false, veganAlt: "Soy curd parfait"
                },
                {
                    type: "Dinner",
                    timing: "8:30 PM",
                    name: "Dal Palak + 2 Multigrain Roti + Baingan Bharta",
                    portion: "1.5 cups dal + 2 roti + 150g bharta",
                    kcal: 490, protein: 26, carbs: 60, fat: 13, cost: 90,
                    why: "Recovery night dinner: light on stomach, rich in iron (dal + palak) for oxygen-carrying capacity. Baingan = low-calorie, high-fiber antioxidant vegetable.",
                    vegSafe: true, veganSafe: true
                }
            ]
        },
        {
            day: "Sunday",
            focus: "Complete Rest & Meal Prep Day",
            focusColor: "bg-teal-50 text-teal-600 border-teal-200",
            meals: [
                {
                    type: "Breakfast",
                    timing: "8:00 AM",
                    name: "Masala Dosa with Sambhar + 2 Boiled Eggs / Paneer Dosa",
                    portion: "2 dosa + 1 cup sambhar + 2 eggs or extra paneer filling",
                    kcal: 480, protein: 28, carbs: 62, fat: 14, cost: 80,
                    why: "Rest day breakfast: moderate carbs, high protein. Dosa fermentation = probiotics. Eggs/paneer on the side = complete protein for overnight muscle synthesis.",
                    vegSafe: false, veganSafe: false, vegAlt: "Paneer/veggie dosa", veganAlt: "Masala dosa with extra sambhar"
                },
                {
                    type: "Mid-Morning",
                    timing: "11:00 AM",
                    name: "Banana + Peanut Butter Smoothie",
                    portion: "1 banana + 1 tbsp PB + 200ml milk / plant milk",
                    kcal: 320, protein: 14, carbs: 42, fat: 11, cost: 35,
                    why: "Potassium from banana repairs muscle cramps. PB adds protein + arginine. Perfect recovery-day smoothie that is satisfying without being heavy.",
                    vegSafe: true, veganSafe: false, veganAlt: "Banana + PB + almond milk"
                },
                {
                    type: "Lunch",
                    timing: "1:30 PM",
                    name: "Biryani Lite — Chicken / Paneer Dum Pulao + Cucumber Raita + Salad",
                    portion: "1.5 cups pulao + 200g protein + 150ml raita",
                    kcal: 700, protein: 46, carbs: 78, fat: 20, cost: 160,
                    why: "Reward meal on rest day: maintains high protein. Dum cooking retains moisture and nutrients better than regular cooking. Raita = probiotic gut reset.",
                    vegSafe: false, veganSafe: false, vegAlt: "Paneer dum pulao", veganAlt: "Veg dum pulao + coconut raita"
                },
                {
                    type: "Evening Snack",
                    timing: "5:00 PM",
                    name: "Warm Turmeric-Pepper Milk + Roasted Peanuts",
                    portion: "250ml golden milk + 30g peanuts",
                    kcal: 270, protein: 14, carbs: 22, fat: 13, cost: 25,
                    why: "Sunday recovery ritual: curcumin in turmeric + piperine = clinical-grade anti-inflammatory combination proven to reduce muscle soreness markers (CRP, IL-6).",
                    vegSafe: true, veganSafe: false, veganAlt: "Golden almond milk"
                },
                {
                    type: "Dinner",
                    timing: "7:30 PM",
                    name: "Grilled Fish / Moong Dal Tadka + Lauki Sabzi + 1 Roti",
                    portion: "200g fish or 1.5 cups dal + 150g lauki + 1 roti",
                    kcal: 410, protein: 38, carbs: 32, fat: 12, cost: 90,
                    why: "Light rest-day dinner. Moong dal = easiest to digest legume, high protein, low flatulence. Lauki = 95% water, reduces water retention and supports kidney health.",
                    vegSafe: false, veganSafe: false, vegAlt: "Moong dal + lauki sabzi", veganAlt: "Moong dal + lauki"
                }
            ]
        }
    ]
};

// ─── SUPPLEMENT STACK ─────────────────────────────────────────────────────────
const supplementStack = [
    {
        name: "Whey / Soy Protein",
        timing: "Post-workout within 30 min",
        dose: "25–30g per serving",
        why: "Fastest amino acid delivery post-training. Leucine content triggers mTOR muscle protein synthesis.",
        priority: "Essential",
        color: "bg-green-50 text-green-700 border-green-200",
        icon: "🥛"
    },
    {
        name: "Creatine Monohydrate",
        timing: "Daily — any time (consistency matters)",
        dose: "3–5g per day",
        why: "Most researched supplement. Increases phosphocreatine stores → 10–15% strength gain in compound lifts. No loading required.",
        priority: "Essential",
        color: "bg-green-50 text-green-700 border-green-200",
        icon: "⚡"
    },
    {
        name: "Caffeine (Black Coffee / Pre-workout)",
        timing: "45–60 min before training",
        dose: "100–200mg (1–2 cups black coffee)",
        why: "Improves strength output, endurance, and reduces perceived exertion. Natural & cheap. Avoid after 2pm to protect sleep quality.",
        priority: "Highly Recommended",
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: "☕"
    },
    {
        name: "Omega-3 Fish Oil / Flaxseed Oil",
        timing: "With any meal",
        dose: "2–3g EPA+DHA daily",
        why: "Reduces exercise-induced DOMS, improves insulin sensitivity, supports joint health under heavy lifting loads.",
        priority: "Highly Recommended",
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: "🐟"
    },
    {
        name: "Vitamin D3 + K2",
        timing: "Morning with fatty meal",
        dose: "2000–4000 IU D3 + 100mcg K2",
        why: "60-80% of Indians are vitamin D deficient. D3 directly impacts testosterone, muscle strength, immune function and bone density.",
        priority: "Recommended",
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: "☀️"
    },
    {
        name: "Magnesium Glycinate",
        timing: "30 min before bed",
        dose: "300–400mg elemental magnesium",
        why: "Involved in 300+ metabolic reactions. Improves sleep quality (deep NREM sleep where 90% of GH release happens), reduces cramps.",
        priority: "Recommended",
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: "😴"
    },
    {
        name: "Zinc (from food or supplement)",
        timing: "With dinner",
        dose: "15–25mg (prefer pumpkin seeds, oysters)",
        why: "Critical for testosterone synthesis, wound healing, protein synthesis. Intense training depletes zinc through sweat rapidly.",
        priority: "Recommended",
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: "💪"
    },
    {
        name: "Beta-Alanine (Optional)",
        timing: "Pre-workout",
        dose: "2–5g daily",
        why: "Increases carnosine in muscles, delays lactic acid build-up. Increases workout capacity for sets lasting 1–4 minutes. Causes harmless tingling.",
        priority: "Optional",
        color: "bg-slate-50 text-slate-600 border-slate-200",
        icon: "🔥"
    }
];

// ─── FOODS TO AVOID (GYM) ────────────────────────────────────────────────────
const avoidFoods = [
    { label: "Deep-Fried Snacks", examples: "Pakoras, samosas, vada pav, bhajia (daily)", why: "Trans fats impair testosterone synthesis and increase systemic inflammation, severely limiting muscle gain." },
    { label: "Refined Sugar & Sweets", examples: "Gulab jamun, rasgulla, mithai, aerated drinks", why: "Causes insulin spikes followed by crashes, promotes fat storage around the abdomen, and disrupts GH pulse." },
    { label: "Alcohol", examples: "Beer, whiskey, cocktails (any amount)", why: "Alcohol suppresses testosterone by up to 23%, inhibits protein synthesis for 24 hrs, and ruins recovery sleep architecture." },
    { label: "Processed Meats", examples: "Hot dogs, sausages, deli meats, nuggets", why: "High sodium + preservatives cause water retention, inflammation and provide minimal muscle-building amino acids." },
    { label: "Excessive Maida Products", examples: "White bread, naan daily, pasta, puri", why: "Spikes insulin rapidly without providing sustained energy. Promotes visceral fat when consumed frequently." },
    { label: "High Sugar Sports Drinks", examples: "Packaged Gatorade, flavored energy drinks", why: "Unless doing 90+ min endurance training, these add unnecessary sugar. Make your own: water + salt + lemon + jaggery." },
];

// ─── TIPS ────────────────────────────────────────────────────────────────────
const gymTips = [
    { tip: "Eat your largest meals around your workout: Pre + Post workout meals are non-negotiable for gym performance", icon: "🏋️" },
    { tip: "Protein every 3–4 hours: Muscle protein synthesis stays elevated for ~3-4 hours per meal — spacing matters", icon: "⏰" },
    { tip: "Carb timing: most carbs before and after workout. Reduce at dinner on rest days for body recomposition", icon: "🍚" },
    { tip: "Sleep 7–9 hours: 90% of Growth Hormone is released during deep sleep — it's when you actually grow muscle", icon: "😴" },
    { tip: "Track protein first: aim for your daily protein target before worrying about carbs or fat", icon: "🎯" },
    { tip: "Progressive overload > perfect diet: Increasing weight/reps consistently beats minor dietary perfection", icon: "📈" },
    { tip: "Drink 500ml water before training: even 2% dehydration reduces strength output by up to 10%", icon: "💧" },
    { tip: "Don't skip post-workout meal: the 30-min window is real for glycogen replenishment even if protein synthesis extends longer", icon: "⚡" },
];

// ─── ICON MAPPING ─────────────────────────────────────────────────────────────
const mealIcons = {
    "Wake-Up Meal": Droplets,
    "Pre-Workout": Zap,
    "Post-Workout": TrendingUp,
    "Breakfast": Coffee,
    "Mid-Morning": Apple,
    "Lunch": Sun,
    "Evening Snack": Leaf,
    "Dinner": Moon,
};

const mealColors = {
    "Wake-Up Meal": { bg: "bg-sky-50", text: "text-sky-600", border: "border-sky-200" },
    "Pre-Workout": { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200" },
    "Post-Workout": { bg: "bg-green-50", text: "text-green-600", border: "border-green-200" },
    "Breakfast": { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200" },
    "Mid-Morning": { bg: "bg-lime-50", text: "text-lime-600", border: "border-lime-200" },
    "Lunch": { bg: "bg-red-50", text: "text-red-600", border: "border-red-200" },
    "Evening Snack": { bg: "bg-teal-50", text: "text-teal-600", border: "border-teal-200" },
    "Dinner": { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-200" },
};

// ─── GROCERY LIST ─────────────────────────────────────────────────────────────
const gymGroceries = {
    "🥩 High-Protein Foods": [
        "Chicken Breast (1kg)", "Eggs (2 dozen)", "Paneer (500g)", "Tuna Cans (4)",
        "Soya Chunks (500g)", "Firm Tofu (400g)", "Whey / Soy Protein Powder",
        "Moong Dal (500g)", "Rajma (500g)", "Kala Chana (500g)", "Dal Makhani Mix (500g)"
    ],
    "🌾 Complex Carbs": [
        "Oats (Rolled, 1kg)", "Brown Rice (1kg)", "Whole Wheat Flour (1kg)", "Sweet Potato (500g)",
        "Besan / Chickpea Flour (500g)", "Multigrain Flour (500g)", "Quinoa (optional, 250g)"
    ],
    "🥑 Healthy Fats": [
        "Natural Peanut Butter (no sugar)", "Almonds (200g)", "Walnuts (100g)",
        "Cashews (100g)", "Pumpkin Seeds (100g)", "Flaxseeds (100g)", "Ghee (200g)"
    ],
    "🥦 Vegetables": [
        "Spinach (Palak, 500g)", "Broccoli (500g)", "Cauliflower (1 head)",
        "Bottle Gourd (Lauki, 2)", "Fenugreek Leaves (Methi)", "Okra (Bhindi, 250g)",
        "Tomatoes (8)", "Onions (8)", "Garlic (2 bulbs)", "Ginger (big piece)"
    ],
    "🍌 Fruits": [
        "Bananas (12)", "Papaya (1 large)", "Amla / Gooseberry", "Kiwi (4)",
        "Beetroot (3)", "Carrots (6)", "Mixed Seasonal Fruits"
    ],
    "🥛 Dairy / Alternatives": [
        "Curd / Thick Dahi (1kg)", "Skimmed Milk (2L)", "Greek Yogurt (500g)",
        "Almond Milk (for vegan option)"
    ],
    "🌿 Supplements & Extras": [
        "Creatine Monohydrate", "Black Coffee / Coffee Powder",
        "Turmeric", "Black Pepper", "Cumin Seeds", "Coriander Powder",
        "Rock Salt / Pink Salt", "Lemon (8)", "Chaat Masala", "Makhana (200g)"
    ]
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function WeeklyDiet() {
    const { dietData } = useDiet();
    const [expandedDay, setExpandedDay] = useState("Monday");
    const [checkedGroceries, setCheckedGroceries] = useState({});
    const [activeSection, setActiveSection] = useState("plan");
    const [showMacros, setShowMacros] = useState(true);

    const weight = dietData.weight || 70;
    const dailyCalories = dietData.dailyCalories || 2200;
    const proteinGrams = Math.round(weight * 2.0);
    const fatGrams = Math.round((dailyCalories * 0.28) / 9);
    const carbGrams = Math.round((dailyCalories - (proteinGrams * 4) - (fatGrams * 9)) / 4);
    const waterLiters = parseFloat((weight * 0.04).toFixed(1));

    const isVegan = dietData.dietType === "vegan";
    const isVeg = ["vegetarian", "eggetarian"].includes(dietData.dietType);

    const toggleGrocery = (key) => {
        setCheckedGroceries(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const sections = [
        { id: "plan", label: "Meal Plan", icon: Dumbbell },
        { id: "supplements", label: "Supplements", icon: Pill },
        { id: "grocery", label: "Groceries", icon: ShoppingCart },
        { id: "tips", label: "Tips & Avoid", icon: Lightbulb },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">

            {/* ── HEADER ── */}
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center">
                        <Dumbbell size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Gym Diet Plan</h1>
                        <p className="text-slate-500 text-sm">Science-backed Indian gym nutrition with nutrient timing</p>
                    </div>
                </div>
            </div>

            {/* ── HERO STATS ── */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
                {/* glowing orbs */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-10" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600 rounded-full blur-3xl opacity-10" />

                <div className="relative z-10">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">Your Gym Nutrition Profile</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {[
                            { label: "Daily Calories", value: `${dailyCalories}`, unit: "kcal", color: "text-orange-400", sub: "Energy target" },
                            { label: "Protein", value: `${proteinGrams}g`, unit: `/day`, color: "text-green-400", sub: `2.0g × ${weight}kg` },
                            { label: "Carbs", value: `${carbGrams}g`, unit: "/day", color: "text-amber-400", sub: "Workout fuel" },
                            { label: "Water", value: `${waterLiters}L`, unit: "/day", color: "text-sky-400", sub: `${weight}kg × 40ml` },
                        ].map(stat => (
                            <div key={stat.label} className="bg-white/8 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                                <p className="text-xs text-slate-400 font-bold uppercase">{stat.label}</p>
                                <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}<span className="text-sm text-slate-400 ml-1">{stat.unit}</span></p>
                                <p className="text-xs text-slate-500 mt-0.5">{stat.sub}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white/8 rounded-2xl p-4 border border-white/10 text-sm text-slate-300 leading-relaxed">
                        <span className="font-bold text-white">Gym Nutrition Strategy: </span>
                        Protein set at <span className="text-green-400 font-bold">2.0g/kg</span> ({proteinGrams}g/day) to maximize muscle protein synthesis. 
                        Carbs timed around workout for peak performance. 6 strategically timed meals prevent catabolism and maintain a positive nitrogen balance throughout the day.
                        All meals are <span className="text-orange-400 font-bold">high-protein Indian foods</span> optimized for taste, budget and results.
                    </div>
                </div>
            </div>

            {/* ── MACRO BREAKDOWN BAR ── */}
            <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <p className="font-bold text-slate-700">Daily Macro Distribution</p>
                    <button onClick={() => setShowMacros(!showMacros)} className="text-slate-400 hover:text-slate-600">
                        {showMacros ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                </div>
                {showMacros && (
                    <>
                        <div className="flex h-5 rounded-full overflow-hidden gap-0.5 mb-3">
                            <div className="bg-green-500 h-full transition-all" style={{ width: `${Math.round((proteinGrams*4/dailyCalories)*100)}%` }} title="Protein" />
                            <div className="bg-amber-400 h-full transition-all" style={{ width: `${Math.round((carbGrams*4/dailyCalories)*100)}%` }} title="Carbs" />
                            <div className="bg-purple-500 h-full transition-all" style={{ width: `${Math.round((fatGrams*9/dailyCalories)*100)}%` }} title="Fat" />
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {[
                                { label: "Protein", value: `${proteinGrams}g`, pct: Math.round((proteinGrams*4/dailyCalories)*100), color: "bg-green-500", note: "Muscle building" },
                                { label: "Carbs", value: `${carbGrams}g`, pct: Math.round((carbGrams*4/dailyCalories)*100), color: "bg-amber-400", note: "Workout fuel" },
                                { label: "Fats", value: `${fatGrams}g`, pct: Math.round((fatGrams*9/dailyCalories)*100), color: "bg-purple-500", note: "Hormones + joints" },
                            ].map(m => (
                                <div key={m.label} className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${m.color}`} />
                                    <span className="font-bold text-slate-700">{m.label}</span>
                                    <span className="text-slate-500">{m.value}</span>
                                    <span className="text-xs text-slate-400">({m.pct}%)</span>
                                    <span className="text-xs text-slate-400 hidden md:inline">· {m.note}</span>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* ── NAVIGATION ── */}
            <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
                {sections.map(sec => (
                    <button
                        key={sec.id}
                        onClick={() => setActiveSection(sec.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                            activeSection === sec.id
                                ? "bg-white text-slate-900 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                        }`}
                    >
                        <sec.icon size={15} />
                        <span className="hidden sm:inline">{sec.label}</span>
                    </button>
                ))}
            </div>

            {/* ══════════════════════════════════════
                SECTION: 7-DAY GYM MEAL PLAN
            ══════════════════════════════════════ */}
            {activeSection === "plan" && (
                <div className="space-y-4">
                    {gymPlans.economy.map((dayPlan) => {
                        const isExpanded = expandedDay === dayPlan.day;
                        const meals = dayPlan.meals;
                        const dayKcal = meals.reduce((a, m) => a + m.kcal, 0);
                        const dayProtein = meals.reduce((a, m) => a + m.protein, 0);
                        const dayCost = meals.reduce((a, m) => a + m.cost, 0);

                        return (
                            <div key={dayPlan.day} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                                <button
                                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50 transition-colors"
                                    onClick={() => setExpandedDay(isExpanded ? null : dayPlan.day)}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-sm shadow-red-200">
                                            {dayPlan.day.slice(0, 3)}
                                        </div>
                                        <div className="text-left">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h3 className="text-base font-bold text-slate-800">{dayPlan.day}</h3>
                                                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${dayPlan.focusColor}`}>
                                                    {dayPlan.focus}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-400 font-medium mt-0.5">
                                                {dayKcal} kcal · {dayProtein}g protein · ₹{dayCost}
                                            </p>
                                        </div>
                                    </div>
                                    {isExpanded
                                        ? <ChevronUp size={20} className="text-slate-400 flex-shrink-0" />
                                        : <ChevronDown size={20} className="text-slate-400 flex-shrink-0" />
                                    }
                                </button>

                                {isExpanded && (
                                    <div className="border-t border-slate-100 divide-y divide-slate-50">
                                        {meals.map((meal, mIdx) => {
                                            const MealIcon = mealIcons[meal.type] || Zap;
                                            const colors = mealColors[meal.type] || mealColors["Lunch"];
                                            const isSwapped = (isVegan && !meal.veganSafe) || (isVeg && !meal.vegSafe);
                                            let displayName = meal.name;
                                            if (isVegan && !meal.veganSafe && meal.veganAlt) displayName = meal.veganAlt;
                                            else if (isVeg && !meal.vegSafe && meal.vegAlt) displayName = meal.vegAlt;

                                            return (
                                                <div key={mIdx} className="p-5 md:p-6">
                                                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                                                        <div className={`w-11 h-11 ${colors.bg} rounded-2xl flex items-center justify-center ${colors.text} flex-shrink-0`}>
                                                            <MealIcon size={20} />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                                <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                                                                    {meal.type}
                                                                </span>
                                                                <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                                                                    <Clock size={11} /> {meal.timing}
                                                                </span>
                                                                {isSwapped && (
                                                                    <span className="text-xs font-bold bg-violet-50 text-violet-600 px-2 py-0.5 rounded-full">
                                                                        🌿 Adapted
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h4 className="font-bold text-slate-800 text-base leading-snug">{displayName}</h4>
                                                            <p className="text-xs text-slate-400 font-medium mt-0.5">{meal.portion}</p>

                                                            {/* Why this meal */}
                                                            <div className="mt-3 bg-slate-50 rounded-xl p-3 border-l-2 border-green-400">
                                                                <p className="text-xs text-slate-600 leading-relaxed">
                                                                    <span className="font-bold text-green-600">🧠 Why: </span>
                                                                    {meal.why}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        {/* Macros */}
                                                        <div className="flex md:flex-col gap-3 md:gap-2 flex-shrink-0">
                                                            <div className="text-center md:text-right">
                                                                <p className="text-[10px] font-bold text-slate-400 uppercase">Kcal</p>
                                                                <p className="font-bold text-slate-800">{meal.kcal}</p>
                                                            </div>
                                                            <div className="text-center md:text-right">
                                                                <p className="text-[10px] font-bold text-green-500 uppercase">Protein</p>
                                                                <p className="font-bold text-slate-800">{meal.protein}g</p>
                                                            </div>
                                                            <div className="text-center md:text-right">
                                                                <p className="text-[10px] font-bold text-slate-400 uppercase">Cost</p>
                                                                <p className="font-bold text-slate-800">₹{meal.cost}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}

                                        {/* Day Summary Bar */}
                                        <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-slate-100 flex flex-wrap items-center gap-6">
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Day Total</span>
                                            <div className="flex flex-wrap gap-4">
                                                <span className="text-sm font-bold text-orange-600 flex items-center gap-1"><Flame size={14} /> {dayKcal} kcal</span>
                                                <span className="text-sm font-bold text-green-600 flex items-center gap-1"><Dumbbell size={14} /> {dayProtein}g protein</span>
                                                <span className="text-sm font-bold text-slate-600 flex items-center gap-1"><Banknote size={14} /> ₹{dayCost}</span>
                                                <span className="text-sm font-bold text-blue-500 flex items-center gap-1"><TrendingUp size={14} /> {Math.round((dayProtein/proteinGrams)*100)}% protein goal</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ══════════════════════════════════════
                SECTION: SUPPLEMENT STACK
            ══════════════════════════════════════ */}
            {activeSection === "supplements" && (
                <div className="space-y-6">
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                                <Award size={20} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Science-Backed Supplement Stack</h2>
                                <p className="text-sm text-slate-400">Evidence-ranked from essential to optional. Food first, supplements second.</p>
                            </div>
                        </div>

                        {/* Priority legend */}
                        <div className="flex flex-wrap gap-3 mt-4 mb-6">
                            {[
                                { label: "Essential", color: "bg-green-100 text-green-700" },
                                { label: "Highly Recommended", color: "bg-blue-100 text-blue-700" },
                                { label: "Recommended", color: "bg-amber-100 text-amber-700" },
                                { label: "Optional", color: "bg-slate-100 text-slate-600" },
                            ].map(p => (
                                <span key={p.label} className={`text-xs font-bold px-3 py-1 rounded-full ${p.color}`}>{p.label}</span>
                            ))}
                        </div>

                        <div className="space-y-4">
                            {supplementStack.map((supp, idx) => (
                                <div key={idx} className={`p-5 rounded-2xl border ${supp.color} transition-all hover:shadow-sm`}>
                                    <div className="flex items-start gap-4">
                                        <span className="text-2xl flex-shrink-0">{supp.icon}</span>
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <h3 className="font-bold text-base">{supp.name}</h3>
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                                    supp.priority === "Essential" ? "bg-green-200 text-green-800" :
                                                    supp.priority === "Highly Recommended" ? "bg-blue-200 text-blue-800" :
                                                    supp.priority === "Recommended" ? "bg-amber-200 text-amber-800" :
                                                    "bg-slate-200 text-slate-700"
                                                }`}>{supp.priority}</span>
                                            </div>
                                            <div className="flex flex-wrap gap-4 text-sm mb-2">
                                                <span className="flex items-center gap-1 font-semibold">
                                                    <Clock size={12} /> {supp.timing}
                                                </span>
                                                <span className="flex items-center gap-1 font-semibold">
                                                    <Target size={12} /> {supp.dose}
                                                </span>
                                            </div>
                                            <p className="text-sm leading-relaxed opacity-80">{supp.why}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
                            <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-amber-700">
                                <span className="font-bold">Important Disclaimer: </span>
                                Supplements are secondary to whole food nutrition. Consult a certified nutritionist or doctor before starting any supplement, especially if you have medical conditions. Always prioritize getting nutrients from real Indian foods first.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════
                SECTION: GROCERY LIST
            ══════════════════════════════════════ */}
            {activeSection === "grocery" && (
                <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Weekly Gym Grocery List</h2>
                            <p className="text-sm text-slate-400 mt-1">Optimized for high protein, budget-friendly Indian shopping</p>
                        </div>
                        <ShoppingCart className="text-red-500" size={28} />
                    </div>
                    <div className="space-y-6">
                        {Object.entries(gymGroceries).map(([category, items]) => (
                            <div key={category}>
                                <h3 className="text-sm font-bold text-slate-600 mb-3">{category}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                    {items.map((item, idx) => {
                                        const key = `${category}-${idx}`;
                                        return (
                                            <button
                                                key={key}
                                                onClick={() => toggleGrocery(key)}
                                                className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                                                    checkedGroceries[key]
                                                        ? "bg-green-50 border-green-200 text-green-700"
                                                        : "border-slate-100 hover:border-slate-200 text-slate-700"
                                                }`}
                                            >
                                                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                                    checkedGroceries[key] ? "bg-green-500 border-green-500" : "border-slate-300"
                                                }`}>
                                                    {checkedGroceries[key] && <Check size={12} className="text-white" />}
                                                </div>
                                                <span className={`text-sm font-semibold ${checkedGroceries[key] ? "line-through opacity-60" : ""}`}>{item}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════
                SECTION: TIPS & AVOID
            ══════════════════════════════════════ */}
            {activeSection === "tips" && (
                <div className="space-y-6">
                    {/* Foods to Avoid */}
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 bg-red-50 rounded-2xl flex items-center justify-center">
                                <AlertTriangle size={20} className="text-red-500" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Foods That Kill Gym Gains</h2>
                                <p className="text-sm text-slate-400">Avoid these to protect your progress</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {avoidFoods.map((f, i) => (
                                <div key={i} className="p-4 bg-red-50/40 rounded-2xl border border-red-100 space-y-1">
                                    <p className="font-bold text-red-700 text-sm">❌ {f.label}</p>
                                    <p className="text-xs text-slate-500 font-medium">e.g. {f.examples}</p>
                                    <p className="text-xs text-slate-400 italic">{f.why}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pro Tips */}
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center">
                                <Star size={20} className="text-green-500" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Pro Gym Nutrition Rules</h2>
                                <p className="text-sm text-slate-400">Habits that separate beginners from advanced athletes</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {gymTips.map((t, i) => (
                                <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 hover:bg-green-50 rounded-2xl transition-colors duration-200">
                                    <span className="text-xl flex-shrink-0">{t.icon}</span>
                                    <p className="text-sm font-semibold text-slate-700 leading-relaxed">{t.tip}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Water + Hydration */}
                    <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-sky-100 flex items-center gap-5">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                            <Droplets size={32} className="text-sky-100" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Hydration Target: {waterLiters}L/day</h3>
                            <p className="text-sky-100 text-sm mt-1 leading-relaxed">
                                Gym rule: <strong>Drink 500ml</strong> 30 min before training · <strong>Sip 150–200ml every 15 min</strong> during training · <strong>500ml + electrolytes</strong> post-workout.
                                Even 2% dehydration drops strength by 10%. Add a pinch of rock salt + lemon to your water during heavy sessions.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
