import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center gap-6 my-24 text-slate-800 dark:text-slate-100">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">Top Doctors to Book</h2>
      <p className="sm:w-1/2 text-center text-sm sm:text-base text-slate-500 dark:text-slate-400">
        Browse through our curated list of highly-rated, verified medical practitioners.
      </p>
      
      <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6 pt-10 px-3 sm:px-0">
        {doctors.slice(0, 10).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              window.scrollTo(0, 0);
            }}
            className="group bg-white dark:bg-darkcard border border-slate-100 dark:border-darkborder/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            key={index}
          >
            <div className="relative aspect-[4/3] bg-indigo-50 dark:bg-slate-900/50 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={item.image}
                alt={item.name}
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                    item.available ? "bg-emerald-500" : "bg-slate-400"
                  }`}
                />
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    item.available ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"
                  }`}
                >
                  {item.available ? "Available" : "Fully Booked"}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">
                {item.name}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                {item.speciality}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <button
        onClick={() => {
          navigate("/doctors");
          window.scrollTo(0, 0);
        }}
        className="bg-primary/5 dark:bg-primary/10 hover:bg-primary text-primary hover:text-white border border-primary/20 px-12 py-3.5 rounded-full mt-12 font-bold transition-all duration-300 shadow-sm"
      >
        View All Doctors
      </button>
    </div>
  );
};

export default TopDoctors;
