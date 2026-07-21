import React, { useState } from "react";
import { healthPackages } from "../data/hospitalData";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const HealthPackages = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const navigate = useNavigate();

  const handleBook = (pkg) => {
    setSelectedPackage(pkg);
    toast.info(`Selected "${pkg.name}". Redirecting to appointment booking...`);
    setTimeout(() => {
      navigate("/doctors");
    }, 1200);
  };

  return (
    <div className="space-y-12 text-slate-800 dark:text-slate-100">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
          Preventive Healthcare
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Comprehensive Health Checkups
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Detect health conditions early with our discounted preventive health screening packages.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {healthPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative bg-white dark:bg-darkcard border ${
              pkg.popular
                ? "border-primary shadow-xl ring-2 ring-primary/20"
                : "border-gray-100 dark:border-darkborder/50 shadow-sm"
            } rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1`}
          >
            {pkg.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                Most Popular
              </span>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{pkg.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{pkg.recommendedFor}</p>
              </div>

              <div className="border-y border-gray-100 dark:border-darkborder/50 py-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 dark:text-slate-100">${pkg.price}</span>
                <span className="text-sm text-slate-400 line-through">${pkg.originalPrice}</span>
                <span className="text-xs font-bold text-emerald-500 ml-auto bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-full">
                  Save {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}%
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{pkg.testCount}:</p>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {pkg.tests.map((test, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary font-bold text-sm">✓</span>
                      <span>{test}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => handleBook(pkg)}
              className={`w-full font-bold py-3 rounded-2xl text-xs transition-all duration-300 mt-6 shadow-md ${
                pkg.popular
                  ? "bg-primary hover:bg-primary/95 text-white shadow-primary/20"
                  : "bg-slate-900 dark:bg-darkbg hover:bg-primary text-white"
              }`}
            >
              Book Package Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthPackages;
