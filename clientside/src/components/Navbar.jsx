import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { token, setToken, userData, theme, setTheme } = useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    navigate("/login");
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "DEPARTMENTS", path: "/departments" },
    { name: "DOCTORS", path: "/doctors" },
    { name: "SERVICES", path: "/services" },
    { name: "PACKAGES", path: "/health-packages" },
    { name: "GALLERY", path: "/gallery" },
    { name: "BLOGS", path: "/blogs" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <div className="sticky top-0 z-50 transition-all duration-300">
      {/* 24/7 Emergency Top Announcement Bar */}
      <div className="bg-gradient-to-r from-indigo-900 via-primary to-indigo-950 text-white py-1.5 px-4 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-300 font-extrabold animate-pulse">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              24/7 Emergency Hotline: (415) 555-0132
            </span>
            <span className="hidden sm:inline text-indigo-200">|</span>
            <span className="hidden sm:inline text-indigo-100">JCI & NABH Accredited Multi-Specialty Hospital</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="http://localhost:5174" target="_blank" rel="noreferrer" className="hover:underline text-indigo-200 hover:text-white transition-colors">
              Doctor Panel ↗
            </a>
            <span className="text-indigo-300">|</span>
            <a href="http://localhost:5174" target="_blank" rel="noreferrer" className="hover:underline text-indigo-200 hover:text-white transition-colors">
              Admin Panel ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-darkcard/90 backdrop-blur-md shadow-md py-3"
            : "bg-white/70 dark:bg-darkcard/70 backdrop-blur-sm border-b border-gray-100 dark:border-darkborder/40 py-4"
        }`}
      >
        <div className="flex items-center justify-between text-sm max-w-7xl mx-auto px-4 sm:px-6">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <img
              className="w-36 sm:w-40 dark:brightness-0 dark:invert transition-all duration-300"
              src={assets.logo}
              alt="Prescripto Hospital"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-5 text-xs font-bold tracking-wider text-slate-700 dark:text-slate-200">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-2 px-1 transition-colors duration-200 hover:text-primary ${
                    isActive ? "text-primary font-extrabold" : ""
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-primary rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </ul>

          {/* User Account / Theme Toggle */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-darkbg hover:bg-slate-200 dark:hover:bg-darkborder transition-colors text-slate-700 dark:text-slate-200"
              title="Toggle Dark/Light Mode"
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

            {token && userData ? (
              <div className="flex items-center gap-2 cursor-pointer group relative">
                <img
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/20"
                  src={userData.image}
                  alt={userData.name}
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1">{userData.name}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">Patient Account</p>
                </div>
                <img className="w-2.5 dark:invert" src={assets.dropdown_icon} alt="" />

                {/* Dropdown Menu */}
                <div className="absolute top-full right-0 pt-3 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 z-50">
                  <div className="min-w-[200px] bg-white dark:bg-darkcard rounded-2xl shadow-xl border border-gray-100 dark:border-darkborder/50 p-2 flex flex-col gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <p
                      onClick={() => navigate("/my-profile")}
                      className="hover:bg-slate-50 dark:hover:bg-darkborder/40 px-3 py-2.5 rounded-xl cursor-pointer transition-colors"
                    >
                      My Profile
                    </p>
                    <p
                      onClick={() => navigate("/my-appointments")}
                      className="hover:bg-slate-50 dark:hover:bg-darkborder/40 px-3 py-2.5 rounded-xl cursor-pointer transition-colors"
                    >
                      My Appointments
                    </p>
                    <div className="h-[1px] bg-slate-100 dark:bg-darkborder/50 my-1" />
                    <p
                      onClick={logout}
                      className="hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 px-3 py-2.5 rounded-xl cursor-pointer transition-colors"
                    >
                      Logout
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="bg-primary hover:bg-primary/95 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-primary/20"
              >
                Patient Sign In
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setShowMenu(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-darkbg text-slate-700 dark:text-slate-200"
              aria-label="Open Navigation Drawer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          showMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setShowMenu(false)}
      >
        <div
          className={`fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white dark:bg-darkcard shadow-2xl transition-transform duration-300 ease-in-out transform ${
            showMenu ? "translate-x-0" : "translate-x-full"
          } flex flex-col justify-between p-6`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-darkborder/50">
              <img className="w-32 dark:brightness-0 dark:invert" src={assets.logo} alt="Logo" />
              <button
                onClick={() => setShowMenu(false)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-darkbg text-slate-500"
              >
                ✕
              </button>
            </div>

            <ul className="mt-6 space-y-2 text-sm font-bold text-slate-700 dark:text-slate-200">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    `block py-3 px-4 rounded-xl transition-all ${
                      isActive
                        ? "bg-primary text-white shadow-sm"
                        : "hover:bg-slate-50 dark:hover:bg-darkborder/40"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-gray-100 dark:border-darkborder/50 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs text-center font-bold">
              <a
                href="http://localhost:5174"
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-xl border border-gray-200 dark:border-darkborder text-slate-700 dark:text-slate-200"
              >
                Doctor Portal
              </a>
              <a
                href="http://localhost:5174"
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-xl border border-gray-200 dark:border-darkborder text-slate-700 dark:text-slate-200"
              >
                Admin Portal
              </a>
            </div>

            {!token && (
              <button
                onClick={() => {
                  setShowMenu(false);
                  navigate("/login");
                }}
                className="w-full bg-primary hover:bg-primary/95 text-white py-3 rounded-xl text-xs font-bold transition-all shadow-md shadow-primary/20"
              >
                Patient Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
