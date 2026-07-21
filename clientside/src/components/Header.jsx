import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-gradient-to-br from-primary via-indigo-600 to-indigo-700 dark:from-indigo-900 dark:via-slate-900 dark:to-slate-900 rounded-3xl px-6 md:px-10 lg:px-20 shadow-xl overflow-hidden my-6 border border-indigo-500/10 transition-all duration-300">
      {/* ------- Left Side ------- */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-6 py-12 md:py-[8vw] m-auto">
        <p className="text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight tracking-tight">
          Book Appointment <br /> With Trusted Doctors
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 text-white/90 text-sm font-medium">
          <img className="w-28 drop-shadow" src={assets.group_profiles} alt="Profiles" />
          <p className="text-center sm:text-left leading-relaxed">
            Simply browse through our extensive list of trusted doctors, <br className="hidden sm:block" />
            schedule your appointment hassle-free.
          </p>
        </div>
        <a
          href="#speciality"
          className="flex items-center gap-3 bg-white text-primary font-bold px-8 py-3.5 rounded-full text-sm shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
        >
          Book Appointment
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>

      {/* ------- Right Side ------- */}
      <div className="md:w-1/2 relative flex items-end justify-center">
        <img
          className="w-full max-w-lg md:absolute bottom-0 h-auto object-contain hover:scale-[1.02] transition-transform duration-500"
          src={assets.header_img}
          alt="Doctors Illustration"
        />
      </div>
    </div>
  );
};

export default Header;
