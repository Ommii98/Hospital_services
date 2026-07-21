import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { DoctorContext } from "../context/DoctorContext";

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  const closeMobile = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  const menuContent = (
    <div className="w-full h-full py-6 flex flex-col justify-between">
      {aToken && (
        <ul className="space-y-1.5 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">Admin Navigation</p>
          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/admin-dashboard"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.home_icon} alt="" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/all-appointments"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.appointment_icon} alt="" />
            <span>Appointments</span>
          </NavLink>

          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/add-doctor"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.add_icon} alt="" />
            <span>Add Doctor</span>
          </NavLink>

          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/doctor-list"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.people_icon} alt="" />
            <span>Doctors List</span>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul className="space-y-1.5 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">Doctor Navigation</p>
          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/doctor-dashboard"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.home_icon} alt="" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/doctor-appointments"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.appointment_icon} alt="" />
            <span>Appointments</span>
          </NavLink>

          <NavLink
            onClick={closeMobile}
            className={({ isActive }) =>
              `flex items-center gap-3.5 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-darkborder/40"
              }`
            }
            to={"/doctor-profile"}
          >
            <img className="w-5 h-5 dark:invert" src={assets.people_icon} alt="" />
            <span>Profile</span>
          </NavLink>
        </ul>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:block w-64 min-h-[calc(100vh-65px)] bg-white dark:bg-darkcard border-r border-gray-200/60 dark:border-darkborder/60 transition-colors">
        {menuContent}
      </aside>

      {/* Mobile Overlay Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMobile}
      >
        <aside
          className={`fixed top-0 left-0 bottom-0 w-72 max-w-full bg-white dark:bg-darkcard shadow-2xl transition-transform duration-300 ease-in-out transform ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-darkborder">
            <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">Navigation Menu</span>
            <button
              onClick={closeMobile}
              className="p-2 rounded-lg bg-slate-100 dark:bg-darkbg text-gray-500"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          {menuContent}
        </aside>
      </div>
    </>
  );
};

export default Sidebar;
