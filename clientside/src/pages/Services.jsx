import React from "react";
import { hospitalServices } from "../data/hospitalData";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12 text-slate-800 dark:text-slate-100">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
          24/7 Clinical Support
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Hospital Care Services
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          State-of-the-art diagnostic imaging, round-the-clock emergency response, mobile ICUs, and advanced surgical suites.
        </p>
      </div>

      {/* Emergency Call Action Card */}
      <div className="bg-gradient-to-r from-indigo-900 via-primary to-indigo-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">Immediate Trauma Response</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold">24/7 Emergency & Cardiac Ambulance</h3>
          <p className="text-indigo-200 text-sm max-w-xl">
            Equipped with mobile ICU ventilators, defibrillators, and emergency physicians for immediate trauma dispatch.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
          <a
            href="tel:911"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-8 py-3.5 rounded-2xl transition-all text-sm text-center shadow-lg"
          >
            Call Emergency (911)
          </a>
          <button
            onClick={() => navigate("/doctors")}
            className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3.5 rounded-2xl transition-all text-sm backdrop-blur-md"
          >
            Find Doctor On Duty
          </button>
        </div>
      </div>

      {/* Services Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hospitalServices.map((service) => (
          <div
            key={service.id}
            className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{service.icon}</span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                  {service.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {service.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {service.desc}
              </p>
            </div>

            <button
              onClick={() => navigate("/contact")}
              className="w-full bg-slate-50 dark:bg-darkbg hover:bg-primary hover:text-white dark:hover:bg-primary text-slate-700 dark:text-slate-300 font-bold py-2.5 rounded-xl text-xs transition-all duration-300"
            >
              Inquire Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
