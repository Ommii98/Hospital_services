import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Account created successfully!");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Welcome back!");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || error.response?.data?.message || "An error occurred during authentication");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-10 text-slate-800 dark:text-slate-100">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-5 m-auto items-start p-8 sm:p-10 w-full max-w-md bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl shadow-lg transition-all"
      >
        {/* Mode Selector Tabs */}
        <div className="flex w-full p-1 bg-slate-100 dark:bg-darkbg rounded-2xl">
          <button
            type="button"
            onClick={() => setState("Login")}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              state === "Login"
                ? "bg-white dark:bg-darkcard text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Patient Login
          </button>
          <button
            type="button"
            onClick={() => setState("Sign Up")}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              state === "Sign Up"
                ? "bg-white dark:bg-darkcard text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Create Account
          </button>
        </div>

        <div className="space-y-1.5 w-full">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            {state === "Sign Up" ? "Create Account" : "Patient Login"}
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Please {state === "Sign Up" ? "fill in your details to register" : "enter your email and password to log in"}
          </p>
        </div>

        {state === "Sign Up" && (
          <div className="w-full space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></span>
              <input
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 pl-12 pr-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                placeholder="Enter your name"
                required
              />
            </div>
          </div>
        )}

        <div className="w-full space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></span>
            <input
              className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 pl-12 pr-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="example@mail.com"
              required
            />
          </div>
        </div>

        <div className="w-full space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></span>
            <input
              className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 pl-12 pr-12 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-primary/95 text-white font-bold w-full py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 mt-4 flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              {state === "Sign Up" ? "Creating Account..." : "Signing In..."}
            </>
          ) : (
            state === "Sign Up" ? "Create Account" : "Login to Account"
          )}
        </button>
      </form>
    </div>
  );
};

export default Login;
