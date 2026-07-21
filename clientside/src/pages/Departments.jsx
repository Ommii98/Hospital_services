import React, { useState } from "react";
import { departments } from "../data/hospitalData";
import { useNavigate } from "react-router-dom";

const Departments = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = departments.filter(
    (dep) =>
      dep.title.toLowerCase().includes(search.toLowerCase()) ||
      dep.shortDesc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12 text-slate-800 dark:text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-slate-100 dark:border-darkborder/50 pb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
            Specialized Medical Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
            Medical Departments
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Explore our multidisciplinary clinical centers led by senior medical specialists.
          </p>
        </div>

        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Search department or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-darkcard px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-sm font-semibold shadow-sm"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-darkcard/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-lg font-bold shadow-sm">
                  {item.icon}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.shortDesc}
                </p>

                <div className="pt-2 space-y-1.5">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Key Clinical Highlights:</p>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {item.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-primary font-bold">✓</span> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between gap-4 border-t border-slate-50 dark:border-darkborder/30 mt-4">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Department Head</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.headDoctor}</p>
              </div>
              <button
                onClick={() => navigate(`/doctors/${item.specialityTag}`)}
                className="bg-primary hover:bg-primary/95 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-primary/20"
              >
                View Doctors
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Departments;
