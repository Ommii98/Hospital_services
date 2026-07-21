import React from "react";
import { specialityData } from "../assets/assets";
import { Link } from "react-router-dom";

const SpecialityMenu = () => {
  return (
    <div className="flex flex-col items-center gap-6 py-20 text-slate-800 dark:text-slate-100" id="speciality">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">Find by Speciality</h2>
      <p className="sm:w-1/2 text-center text-sm sm:text-base text-slate-500 dark:text-slate-400">
        Simply browse through our extensive list of trusted doctors, categorized by their medical specializations.
      </p>
      <div className="flex sm:justify-center gap-6 pt-8 w-full overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-800">
        {specialityData.map((item, index) => (
          <Link
            onClick={() => window.scrollTo(0, 0)}
            className="flex flex-col items-center p-4 rounded-2xl bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 min-w-28 sm:min-w-32 cursor-pointer"
            key={index}
            to={`/doctors/${item.speciality}`}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-50 dark:bg-darkbg flex items-center justify-center p-2 mb-3">
              <img className="w-full h-full object-contain" src={item.image} alt={item.speciality} />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-center text-slate-700 dark:text-slate-200">{item.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SpecialityMenu;
