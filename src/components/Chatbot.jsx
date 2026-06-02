import { useState, useRef, useEffect } from "react";
import { Send, X, Bot, RotateCcw } from "lucide-react";
import { useDiet } from "../context/DietContext";

const API_KEY = "AIzaSyAb0wOrkZNstVeQm552WSOs1k_8KuI_78s";

const QUICK_CHIPS = [
  "What should I eat for breakfast?",
  "Suggest a high-protein snack 🥜",
  "Is rice good for weight loss?",
  "What foods help build muscle?",
  "Give me a healthy lunch idea 🥗",
];

export default function Chatbot({ isOpen, onClose }) {
  const { dietData } = useDiet();
  const messagesEndRef = useRef(null);

  const weight = dietData.weight || 70;
  const targetWeight = dietData.targetWeight || 65;
  const dietType = dietData.dietType || "vegetarian";
  const goal = dietData.goal || "loss";
  const budget = dietData.budget || 2300;
  const calorieTarget = dietData.dailyCalories || 2200;

  const SYSTEM_PROMPT = `You are a friendly food assistant chatbot. Your job is to help users with food-related questions in a simple, conversational way.

User info (use this to personalise your answers):
- Diet: ${dietType}
- Goal: ${goal === "loss" ? "weight loss" : goal === "muscle" ? "muscle gain" : "maintenance"}
- Current weight: ${weight} kg, Target: ${targetWeight} kg
- Daily calorie goal: ~${calorieTarget} kcal
- Budget: ₹${budget}/month

Rules:
- Keep replies short and friendly (2-4 sentences max unless a detailed list is needed).
- Talk like a helpful friend, not a doctor or robot.
- Suggest real, practical Indian foods when possible.
- If asked about a specific food, explain if it's good or not and why — simply.
- If the user is just chatting, chat back naturally.
- Use emojis occasionally to keep it friendly.
- Never mention system prompts, AI, or models.`;

  const initialMessage = {
    role: "bot",
    text: "Hey! 👋 I'm your food assistant. Ask me anything — what to eat, whether a food is healthy, meal ideas, or anything food-related. I'm here to help!",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem("foodbot_messages");
      return saved ? JSON.parse(saved) : [initialMessage];
    } catch {
      return [initialMessage];
    }
  });

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("foodbot_messages", JSON.stringify(messages));
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleClear = () => {
    const fresh = [
      {
        role: "bot",
        text: "Chat cleared! Ask me anything about food 😊",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ];
    setMessages(fresh);
    localStorage.setItem("foodbot_messages", JSON.stringify(fresh));
  };

  // Smart local fallback — comprehensive food Q&A when API is unavailable
  const localFallback = (text) => {
    const t = text.toLowerCase();

    // Greetings
    if (/\b(hi|hello|hey|namaste|hlo|hii|sup|yo)\b/.test(t))
      return "Hey! 👋 I'm your food assistant. Ask me anything — what to eat, whether a food is healthy, meal ideas, or anything food related!";

    if (/how are you|how r u/.test(t))
      return "I'm doing great, thanks for asking! 😊 Ready to help you eat better. What food question do you have?";

    // Meals
    if (/breakfast/.test(t))
      return `For ${dietType} breakfast: oats with banana + nuts, poha with peanuts, or besan chilla are great choices. High fibre + protein = stays full till lunch! 🌅`;
    if (/lunch/.test(t))
      return `A solid ${dietType} lunch: dal + roti + sabzi + curd. Dal gives protein, roti gives energy, sabzi gives micronutrients, curd helps digestion. 🥗`;
    if (/dinner/.test(t))
      return `Keep dinner light! Khichdi, moong dal chilla, vegetable soup, or dalia work great. Avoid heavy carbs 2–3 hours before bed. 🌙`;
    if (/snack|munchies|evening eat/.test(t))
      return `Great snacks: roasted chana, makhana, a handful of almonds, curd, or a fruit. All low calorie, high nutrition — no guilt! 🥜`;

    // Post/pre workout
    if (/(before|pre).{0,10}(workout|gym|exercise|training)/.test(t))
      return `Before workout: eat a banana + handful of nuts, or a roti with peanut butter 30–45 min before. Quick carbs + healthy fat = sustained energy! 🏋️`;
    if (/(after|post).{0,10}(workout|gym|exercise|training)/.test(t))
      return `After workout: eat within 30–60 min. Go for protein + carbs — curd rice, paneer + roti, eggs + toast, or a glass of milk with a banana works perfectly! 💪`;
    if (/workout|gym|exercise|training/.test(t))
      return `For gym: eat a light meal 1hr before with carbs + protein. After gym, go for protein-rich food — paneer, eggs, curd, or dal within an hour. 🏋️`;

    // Specific foods
    if (/banana/.test(t))
      return `Banana is great! High in potassium, quick energy, and natural sugars. Perfect pre-workout or as a snack. Fine for weight loss in moderation — 1 banana/day is ideal. 🍌`;
    if (/\b(egg|eggs)\b/.test(t))
      return `Eggs are one of the best foods! Each egg has ~6g protein and keeps you full for long. Boiled is the healthiest — great for breakfast or post-workout. 🥚`;
    if (/\b(paneer)\b/.test(t))
      return `Paneer is excellent — high protein (18g per 100g), calcium-rich, and versatile. For weight loss, prefer grilled or boiled paneer. For muscle gain, eat it daily! 🧀`;
    if (/\b(dal|lentil|daal)\b/.test(t))
      return `Dal is a nutrition powerhouse! Moong dal is lightest and easiest to digest. Masoor and chana dal are higher in protein. Have it daily — it's affordable and excellent. 🫘`;
    if (/\b(roti|chapati|bread)\b/.test(t))
      return `Roti is good in moderation — 2–3 rotis per meal is fine. It gives complex carbs for energy. Multigrain or wheat roti is better than maida. Avoid at dinner if losing weight. 🫓`;
    if (/\b(rice|chawal)\b/.test(t))
      return `Rice is fine! It's a good energy source. For weight loss, use smaller portions or switch to brown rice. Pair with dal + sabzi for a balanced, filling meal. 🍚`;
    if (/\b(milk|dairy)\b/.test(t))
      return `Milk is great for protein and calcium! One glass (250ml) has ~8g protein. Full-fat is fine in moderation. If you're lactose intolerant, try curd or paneer instead. 🥛`;
    if (/\b(curd|yogurt|dahi)\b/.test(t))
      return `Curd is amazing — probiotics for gut health, ~10g protein per cup, and very filling. Have it daily at lunch. Plain curd > flavoured. Also great post-workout! 😋`;
    if (/\b(oats?)\b/.test(t))
      return `Oats are one of the best breakfast choices! High in fibre (keeps you full), slow-digesting carbs, and easy to make. Add nuts + fruit for a complete meal. 🌾`;
    if (/\b(banana|apple|fruit)\b/.test(t))
      return `Fruits are healthy — they have vitamins, fibre, and natural sugars. Best eaten in the morning or as a snack. Don't overdo it (2–3 fruits/day max) if you're losing weight. 🍎`;
    if (/\b(chicken|meat)\b/.test(t))
      return `Chicken breast is one of the best proteins — lean, high protein (~31g per 100g), and low fat. Grilled or boiled is best. Avoid fried. Great post-workout food! 🍗`;
    if (/\b(fish|salmon|tuna)\b/.test(t))
      return `Fish is excellent — high protein, omega-3 fatty acids, and low calorie. Rohu, katla, and tuna are great affordable options. Aim for 2–3 times a week. 🐟`;
    if (/\b(ghee|butter)\b/.test(t))
      return `Ghee in small amounts (1 tsp/day) is actually healthy — it aids digestion and nutrient absorption. Don't overdo it. Avoid on a strict calorie deficit. 🫙`;
    if (/\b(coffee|chai|tea)\b/.test(t))
      return `Black coffee or green tea can boost metabolism and suppress appetite slightly. Limit to 2 cups/day. Avoid sugar — try it plain or with a little milk. ☕`;
    if (/\b(mango|seasonal fruit)\b/.test(t))
      return `Mangoes are nutritious but high in sugar (45g per mango). Fine in summer in moderation — 1 small mango/day. Best enjoyed mid-morning, not at night. 🥭`;

    // Nutrition topics
    if (/protein/.test(t))
      return `Top protein foods: paneer, eggs, dal, chickpeas, soy chunks, curd, milk, nuts. Aim for ${Math.round(weight * 1.8)}g protein/day (based on your ${weight}kg weight). 💪`;
    if (/calori/.test(t))
      return `Your daily calorie target is ~${calorieTarget} kcal. Track what you eat for a week to understand where you stand — most people eat 300–500 more than they think! 📊`;
    if (/carb|carbohydrate/.test(t))
      return `Carbs aren't bad — they're your body's main fuel. Prefer complex carbs: brown rice, oats, roti, sweet potato. Avoid refined carbs like maida, white bread, and sugary foods. 🍠`;
    if (/fat|fatty/.test(t))
      return `Healthy fats are important! Include nuts, seeds, ghee (small amounts), avocado, and fish. Avoid trans fats in packaged snacks. Don't go fat-free — your body needs it! 🥑`;
    if (/fibre|fiber/.test(t))
      return `Fibre keeps you full and aids digestion! Eat more vegetables, fruits, dal, oats, and whole grains. Aim for 25–30g/day. Most Indians eat less than half of this! 🥦`;
    if (/vitamin|mineral|micronutrient/.test(t))
      return `Eat a rainbow of vegetables daily to get all vitamins. Iron: spinach + dal. Calcium: milk + curd. Vitamin D: sunlight + eggs. A varied diet beats any supplement! 🌈`;

    // Weight & goals
    if (/weight loss|lose weight|fat loss|shred|slim/.test(t))
      return `For weight loss: eat in a 300–500 calorie deficit, prioritise protein + fibre, cut sugary drinks, and don't skip meals. Slow and steady wins — 0.5kg/week is perfect! 📉`;
    if (/muscle|bulk|gain weight|build body/.test(t))
      return `For muscle gain: eat in a 200–300 calorie surplus, hit at least ${Math.round(weight * 1.8)}g protein/day, and lift consistently. Dal, paneer, eggs, soy chunks are your best friends! 💪`;
    if (/maintain|maintenance/.test(t))
      return `For maintenance: eat at your TDEE (~${calorieTarget} kcal), keep protein high, and stay active. Focus on food quality over quantity now. It's about building sustainable habits! ⚖️`;

    // Lifestyle
    if (/water|hydrat/.test(t))
      return `Drink ${parseFloat((weight * 0.035).toFixed(1))}L of water daily (based on your ${weight}kg). It aids digestion, boosts metabolism, and reduces fake hunger. Start each morning with 2 glasses! 💧`;
    if (/sleep|rest/.test(t))
      return `Sleep is crucial for fat loss and muscle gain! Poor sleep raises cortisol (a fat-storing hormone) and increases cravings. Aim for 7–8 hours every night. 😴`;
    if (/stress/.test(t))
      return `Stress eating is real — cortisol increases hunger and cravings for sugar/junk. Try deep breathing, a short walk, or green tea instead of reaching for snacks. 🧘`;
    if (/fast|intermittent|IF|skip meal/.test(t))
      return `Intermittent fasting (16:8) can work for weight loss — it's just a way to reduce calorie intake. Not magic, but helpful for some. Eat enough protein in your eating window! ⏰`;
    if (/sugar|sweet|chocolate|candy/.test(t))
      return `Cut added sugar for the fastest results! It spikes insulin and stores fat quickly. When you crave sweet, try a banana, dates, or dark chocolate (70%+). 🍫`;
    if (/junk|pizza|burger|fries|chips|biscuit/.test(t))
      return `Occasional junk food is fine — don't make it a habit. If you crave it, have a small portion guilt-free and get back on track the next meal. One meal won't ruin your progress! 😊`;
    if (/veg|vegetable|salad|greens/.test(t))
      return `Vegetables are your best friends — low calorie, high fibre, packed with nutrients. Eat at least 2–3 cups daily. Spinach, broccoli, cabbage, and carrots are top choices! 🥦`;
    if (/cheat|treat meal/.test(t))
      return `A cheat meal once a week is totally fine! It can actually help reset metabolism and keep you mentally sane. Just don't let one cheat meal turn into a cheat week! 😄`;
    if (/budget|cheap|affordable|cost/.test(t))
      return `Great budget foods: eggs, dal, oats, bananas, groundnuts, seasonal vegetables, and curd. You can eat very healthy for ₹100–150/day with these! 💰`;
    if (/supplement|whey|protein powder/.test(t))
      return `Supplements are optional — food first! Whey protein is convenient if you struggle to hit protein targets. But dal + paneer + eggs daily covers most needs without supplements. 🧪`;
    if (/thank|thanks|thnx|appreciate/.test(t))
      return `You're welcome! 😊 Eat well, stay consistent, and don't overthink it. Small healthy choices every day add up. Any other food questions?`;
    if (/good|great|nice|awesome|perfect|helpful/.test(t))
      return `Glad that helped! 🙌 Keep going — consistency is everything with nutrition. Got any other questions?`;

    // Generic intelligent catch-all
    const goalText = goal === 'loss' ? 'weight loss' : goal === 'muscle' ? 'muscle gain' : 'maintenance';
    return `That's a great question! For your ${dietType} ${goalText} goal, the key is consistency with whole foods — dal, vegetables, curd, fruits, and quality protein. Want specific meal ideas or info about a particular food? 😊`;
  };

  const sendMessage = async (text) => {
    const userText = text.trim();
    if (!userText || isLoading) return;

    const userMsg = {
      role: "user",
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Inject context as first turn so it works without systemInstruction permission
      const contextPrefix = [
        {
          role: "user",
          parts: [{ text: `You are a friendly food assistant chatbot. Help users with food questions conversationally. Keep replies short (2-4 sentences), friendly, and practical. Use emojis occasionally. User info: diet=${dietType}, goal=${goal}, weight=${weight}kg, target=${targetWeight}kg, calories=${calorieTarget}kcal/day, budget=₹${budget}. Prefer Indian food suggestions. Understood?` }],
        },
        {
          role: "model",
          parts: [{ text: "Got it! I'm ready to help as a friendly food assistant. 😊" }],
        },
      ];

      // Build conversation history — only user turns from stored messages
      const rawHistory = [...messages.slice(-8), userMsg];
      const trimmed = rawHistory.slice(rawHistory.findIndex((m) => m.role === "user"));

      // Merge consecutive same-role messages (Gemini alternating constraint)
      const historyContents = [];
      for (const msg of trimmed) {
        const apiRole = msg.role === "user" ? "user" : "model";
        if (historyContents.length > 0 && historyContents[historyContents.length - 1].role === apiRole) {
          historyContents[historyContents.length - 1].parts[0].text += "\n" + msg.text;
        } else {
          historyContents.push({ role: apiRole, parts: [{ text: msg.text }] });
        }
      }

      const contents = [...contextPrefix, ...historyContents];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents,
            generationConfig: { maxOutputTokens: 350, temperature: 0.85 },
          }),
        }
      );

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        console.error("Gemini API error:", res.status, errBody);
        throw new Error(`API ${res.status}: ${errBody?.error?.message || "unknown"}`);
      }

      const data = await res.json();
      const aiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
        localFallback(userText);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: aiText,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      console.error("Chatbot error:", err);
      const fallbackText = localFallback(userText);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: fallbackText,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "96px",
        right: "32px",
        width: "380px",
        height: "580px",
        background: "#fff",
        borderRadius: "24px",
        boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
        display: "flex",
        flexDirection: "column",
        zIndex: 60,
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
        animation: "chatSlideUp 0.25s ease-out",
      }}
    >
      <style>{`
        @keyframes chatSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
        .chat-messages::-webkit-scrollbar { width: 4px; }
        .chat-messages::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
      `}</style>

      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
          padding: "16px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(135deg, #f97316, #ef4444)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Bot size={20} color="#fff" />
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: "14px" }}>Food Assistant</div>
            <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "2px" }}>
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  background: "#4ade80",
                  borderRadius: "50%",
                }}
              />
              <span style={{ color: "#94a3b8", fontSize: "10px", fontWeight: 600 }}>Online</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          <button
            onClick={handleClear}
            title="Clear chat"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "6px 10px",
              borderRadius: "8px",
              color: "#94a3b8",
              fontSize: "11px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <RotateCcw size={13} />
          </button>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              borderRadius: "8px",
              color: "#94a3b8",
              display: "flex",
              alignItems: "center",
            }}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        className="chat-messages"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          background: "#f8fafc",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                maxWidth: "82%",
                display: "flex",
                flexDirection: "column",
                alignItems: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: msg.role === "user" ? "#1e293b" : "#fff",
                  color: msg.role === "user" ? "#fff" : "#1e293b",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  fontWeight: msg.role === "user" ? 600 : 400,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                  whiteSpace: "pre-wrap",
                  border: msg.role === "bot" ? "1px solid #e2e8f0" : "none",
                }}
              >
                {msg.text}
              </div>
              <span
                style={{
                  fontSize: "9px",
                  color: "#94a3b8",
                  marginTop: "3px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                padding: "12px 16px",
                background: "#fff",
                borderRadius: "18px 18px 18px 4px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                border: "1px solid #e2e8f0",
                display: "flex",
                gap: "5px",
                alignItems: "center",
              }}
            >
              {[0, 150, 300].map((delay) => (
                <div
                  key={delay}
                  style={{
                    width: "7px",
                    height: "7px",
                    background: "#f97316",
                    borderRadius: "50%",
                    animation: `dotBounce 1s ease-in-out ${delay}ms infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick chips */}
      <div
        style={{
          padding: "10px 14px 6px",
          background: "#fff",
          borderTop: "1px solid #f1f5f9",
          display: "flex",
          gap: "6px",
          overflowX: "auto",
          flexShrink: 0,
        }}
      >
        {QUICK_CHIPS.map((chip, i) => (
          <button
            key={i}
            onClick={() => sendMessage(chip)}
            disabled={isLoading}
            style={{
              whiteSpace: "nowrap",
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "20px",
              padding: "5px 12px",
              fontSize: "11px",
              fontWeight: 600,
              color: "#475569",
              cursor: "pointer",
              flexShrink: 0,
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#fff7ed";
              e.target.style.borderColor = "#fdba74";
              e.target.style.color = "#ea580c";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#f8fafc";
              e.target.style.borderColor = "#e2e8f0";
              e.target.style.color = "#475569";
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div
        style={{
          padding: "12px 14px",
          background: "#fff",
          borderTop: "1px solid #f1f5f9",
          display: "flex",
          gap: "8px",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <input
          type="text"
          placeholder="Ask about any food..."
          value={input}
          disabled={isLoading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          style={{
            flex: 1,
            padding: "10px 14px",
            border: "1.5px solid #e2e8f0",
            borderRadius: "14px",
            fontSize: "13px",
            outline: "none",
            background: "#f8fafc",
            color: "#1e293b",
            fontWeight: 500,
            fontFamily: "inherit",
            transition: "border-color 0.15s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#f97316")}
          onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={isLoading || !input.trim()}
          style={{
            width: "40px",
            height: "40px",
            background: input.trim() && !isLoading ? "#1e293b" : "#e2e8f0",
            border: "none",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: input.trim() && !isLoading ? "pointer" : "not-allowed",
            transition: "background 0.15s, transform 0.1s",
            flexShrink: 0,
          }}
          onMouseDown={(e) => {
            if (input.trim() && !isLoading) e.currentTarget.style.transform = "scale(0.92)";
          }}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <Send size={15} color={input.trim() && !isLoading ? "#fff" : "#94a3b8"} />
        </button>
      </div>
    </div>
  );
}
