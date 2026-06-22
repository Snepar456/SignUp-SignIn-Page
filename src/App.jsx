import { useState } from "react";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      users.push(formData);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Signup successful!");
      setIsLogin(true);
      return;
    }

    const user = users.find(
      (u) =>
        u.email === formData.email &&
        u.password === formData.password
    );

    if (!user) {
      alert("Invalid credentials");
      return;
    }

    alert("Login success");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl p-8 text-white">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-1">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <p className="text-center text-white/80 text-sm mb-6">
          {isLogin
            ? "Sign in to continue"
            : "Sign up to get started"}
        </p>

        {/* TOGGLE */}
        <div className="flex bg-white/10 p-1 rounded-full mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-full text-sm transition ${
              isLogin ? "bg-white text-black font-semibold" : ""
            }`}
          >
            Sign In
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-full text-sm transition ${
              !isLogin ? "bg-white text-black font-semibold" : ""
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* FORM */}
        <div className="text-black">
          {isLogin ? (
            <SignIn
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          ) : (
            <SignUp
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          )}
        </div>

      </div>
    </div>
  );
}