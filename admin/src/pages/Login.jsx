import React, { useContext, useState } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../context/DoctorContext";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (state === "Admin") {
        const { data } = await axios.post(backendUrl + "/api/admin/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
          toast.success("Admin authenticated successfully!");
        } else {
          toast.error(data.message || "Invalid credentials");
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/doctor/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          toast.success("Doctor authenticated successfully!");
        } else {
          toast.error(data.message || "Invalid credentials");
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || error.response?.data?.message || "Authentication failed. Please check network connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 text-slate-800 dark:text-slate-100">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-5 m-auto items-start p-8 sm:p-10 w-full max-w-md bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl shadow-lg transition-all"
      >
        {/* Mode Selector Tabs */}
        <div className="flex w-full p-1 bg-slate-100 dark:bg-darkbg rounded-2xl">
          <button
            type="button"
            onClick={() => setState("Admin")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              state === "Admin"
                ? "bg-white dark:bg-darkcard text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Admin Portal
          </button>
          <button
            type="button"
            onClick={() => setState("Doctor")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              state === "Doctor"
                ? "bg-white dark:bg-darkcard text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Doctor Portal
          </button>
        </div>

        <div className="space-y-1.5 w-full">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            <span className="text-primary">{state}</span> Login
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Sign in to access your administrative dashboard
          </p>
        </div>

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
              {showPassword ? "Hide" : "Show"}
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
              Authenticating...
            </>
          ) : (
            `Login to ${state} Portal`
          )}
        </button>
      </form>
    </div>
  );
};

export default Login;
