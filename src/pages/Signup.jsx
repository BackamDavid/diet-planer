import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup, googleLogin } from "../services/authService";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await signup(email, password);
      alert("Verification email sent! Please check your inbox.");
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-[400px]">
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-slate-500 mb-8">Join us to start your diet plan</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-4 rounded-xl border"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-4 rounded-xl border"
        />

        <button
          onClick={handleSignup}
          className="w-full bg-green-500 text-white py-4 rounded-xl mb-4 hover:bg-green-600"
        >
          Sign Up
        </button>

        <button
          onClick={handleGoogleLogin}
          className="w-full border py-4 rounded-xl hover:bg-slate-50 mb-6"
        >
          Continue with Google
        </button>

        <p className="text-center text-slate-500">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-green-500 font-semibold hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}