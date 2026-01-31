import { useState } from "react";

function LoginPage({ onNavigateToSignup, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Get saved user from LocalStorage
    const savedUser = JSON.parse(localStorage.getItem("userAccount"));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      localStorage.setItem("isLoggedIn", "true"); // Set session
      onLoginSuccess(); // App.jsx ko update karo
    } else {
      alert("Invalid Email or Password! Did you sign up first?");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Welcome Back</h2>
          <p className="text-slate-500 mt-2">Login to manage your resumes</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="name@example.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-blue-200 transition-all active:scale-[0.98]">
            Login
          </button>
        </form>
        <p className="mt-8 text-center text-slate-600">
          New here? <button onClick={onNavigateToSignup} className="text-blue-600 font-bold hover:underline">Create Account</button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;