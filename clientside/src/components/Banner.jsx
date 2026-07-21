import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="flex bg-gradient-to-br from-primary to-indigo-700 dark:from-indigo-950 dark:to-slate-900 rounded-3xl px-6 sm:px-10 md:px-14 lg:px-20 my-24 shadow-xl overflow-hidden border border-indigo-500/10">
      {/* ---------- Left Side -------- */}
      <div className="flex-1 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          <p>Book Appointment</p>
          <p className="mt-2 text-indigo-200">With 100+ Trusted Doctors</p>
        </div>
        <button
          onClick={() => {
            navigate("/login");
            window.scrollTo(0, 0);
          }}
          className="bg-white text-primary font-bold px-8 py-3.5 rounded-full mt-8 hover:shadow-xl hover:scale-[1.03] transition-all duration-300 text-sm sm:text-base"
        >
          Create Account
        </button>
      </div>

      {/* ---------- Right Side -------- */}
      <div className="hidden md:block md:w-1/2 lg:w-[370px] relative flex items-end justify-center">
        <img
          className="w-full absolute bottom-0 right-0 max-h-[110%] object-contain"
          src={assets.appointment_img}
          alt="Appointment Banner"
        />
      </div>
    </div>
  );
};

export default Banner;
