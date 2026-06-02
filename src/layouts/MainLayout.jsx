import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Utensils,
    LineChart,
    User,
    LogOut,
    MessageSquare,
    ChevronRight,
    X
} from "lucide-react";
import { logout } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import Chatbot from "../components/Chatbot";

export default function Layout({ children }) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isChatOpen, setIsChatOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: Utensils, label: "Diet Plan", path: "/diet-plan" },
        { icon: LineChart, label: "Analytics", path: "/analytics" },
        { icon: User, label: "Profile", path: "/profile" },
    ];

    if (!user) return <>{children}</>;

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white">
                            <Utensils size={24} />
                        </div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">DietAI</span>
                    </div>

                    <nav className="space-y-1">
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${isActive
                                        ? "bg-green-50 text-green-600"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon size={20} className={isActive ? "text-green-600" : "text-slate-400 group-hover:text-slate-600"} />
                                        <span className="font-medium">{item.label}</span>
                                    </div>
                                    {isActive && <ChevronRight size={16} />}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full p-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 md:hidden">
                    <div className="flex items-center gap-2">
                        <Utensils size={24} className="text-green-500" />
                        <span className="text-lg font-bold">DietAI</span>
                    </div>
                    {/* Mobile menu toggle would go here */}
                </header>
                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-6xl mx-auto w-full">
                        {children}
                    </div>
                </div>
            </main>

            {/* AI Chatbot Floating Button */}
            <button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`fixed bottom-8 right-8 w-14 h-14 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all active:scale-95 z-50 ${isChatOpen ? 'bg-slate-800' : 'bg-green-600'}`}
            >
                {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </button>

            <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </div>
    );
}
