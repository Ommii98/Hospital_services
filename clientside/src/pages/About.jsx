import React from "react";
import { assets } from "../assets/assets";
import { accreditations, ceoMessage, hospitalStats } from "../data/hospitalData";

const About = () => {
  return (
    <div className="space-y-16 text-slate-800 dark:text-slate-100">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
          18+ Years of Medical Excellence
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          About Prescripto Hospital
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          A multi-specialty tertiary care institution committed to clinical innovation, patient safety, and compassionate care.
        </p>
      </div>

      {/* Main Story & Image */}
      <div className="flex flex-col lg:flex-row gap-12 items-center bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-8 sm:p-12 rounded-3xl shadow-sm">
        <div className="w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden shadow-md">
          <img
            className="w-full h-full object-cover"
            src={assets.about_image}
            alt="Prescripto Healthcare"
          />
        </div>
        <div className="w-full lg:w-1/2 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Pioneering Healthcare Solutions Since 2008</h3>
          <p>
            Prescripto Hospital was founded with a singular vision: to deliver world-class tertiary medical care powered by advanced diagnostic technology and compassionate medical professionals. Over the last 18 years, we have grown into an 85,000+ patient recovery ecosystem.
          </p>
          <p>
            Our facility features 25+ specialized departments, 150+ emergency trauma beds, Level-III NICUs, robotic surgical suites, and 3T MRI imaging labs.
          </p>
        </div>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {hospitalStats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl text-center shadow-sm space-y-1"
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-2">{stat.count}</p>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* CEO Leadership Statement */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center gap-8">
        <img
          src={ceoMessage.image}
          alt={ceoMessage.name}
          className="w-36 h-36 rounded-full object-cover border-4 border-primary/40 shadow-xl flex-shrink-0"
        />
        <div className="space-y-3 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">CEO & Executive Message</span>
          <p className="text-lg sm:text-xl font-bold italic text-indigo-100">"{ceoMessage.quote}"</p>
          <div>
            <h4 className="font-bold text-base text-white">{ceoMessage.name}</h4>
            <p className="text-xs text-indigo-300 font-semibold">{ceoMessage.title}</p>
          </div>
        </div>
      </div>

      {/* Accreditations Section */}
      <div className="space-y-6 text-center">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Global Accreditations & Certifications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {accreditations.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl shadow-sm text-left space-y-2"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                {item.badge}
              </span>
              <h4 className="font-bold text-base text-slate-900 dark:text-slate-100 pt-1">{item.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
