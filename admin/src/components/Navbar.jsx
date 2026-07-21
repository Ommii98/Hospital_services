import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AdminContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";
import { AppContext } from "../context/AppContext";

const Navbar = ({ onToggleMobileMenu }) => {
  const { aToken, setAToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);
  const { theme, setTheme } = useContext(AppContext);

  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
    if (aToken) {
      setAToken("");
      localStorage.removeItem("aToken");
    }
    if (dToken) {
      setDToken("");
      localStorage.removeItem("dToken");
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="sticky top-0 z-40 flex justify-between items-center px-4 sm:px-8 py-3 border-b bg-white/80 dark:bg-darkcard/80 backdrop-blur-md border-gray-200/60 dark:border-darkborder/60 text-slate-800 dark:text-slate-100 transition-colors">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger toggle */}
        <button
          onClick={onToggleMobileMenu}
          className="p-2 rounded-lg bg-gray-100 dark:bg-darkbg text-gray-700 dark:text-gray-200 md:hidden hover:bg-gray-200 dark:hover:bg-darkborder transition-colors"
          aria-label="Toggle Navigation Drawer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>

        <img
          className="w-32 sm:w-36 cursor-pointer dark:brightness-0 dark:invert transition-all"
          src={assets.admin_logo}
          alt="Prescripto Panel"
          onClick={() => navigate(aToken ? "/admin-dashboard" : "/doctor-dashboard")}
        />

        <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border border-primary/30 bg-primary/10 text-primary">
          {aToken ? "Admin Panel" : "Doctor Panel"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-darkbg dark:hover:bg-darkborder transition-colors text-gray-700 dark:text-gray-200"
          aria-label="Toggle Theme"
        >
          {theme === "light" ? (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          )}
        </button>

        <button
          onClick={logout}
          className="bg-primary hover:bg-primary/95 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-sm hover:shadow shadow-primary/20"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
