import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const [relDoc, setRelDocs] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDocs(doctorsData);
    }
  }, [doctors, speciality, docId]);

  return (
    <div className="flex flex-col items-center gap-6 my-20 text-slate-800 dark:text-slate-100">
      <h2 className="text-3xl font-bold tracking-tight text-center">Related Doctors</h2>
      <p className="sm:w-1/2 text-center text-sm text-slate-500 dark:text-slate-400 mx-auto">
        Browse through other trusted specialists in the same medical category.
      </p>
      
      <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6 pt-10 px-3 sm:px-0">
        {relDoc.slice(0, 5).map((item, index) => (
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
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.available ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
                  }`}
                />
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    item.available ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"
                  }`}
                >
                  {item.available ? "Available" : "Fully Booked"}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">
                {item.name}
              </h3>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                {item.speciality}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      {relDoc.length > 5 && (
        <button
          onClick={() => {
            navigate(`/doctors/${speciality}`);
            window.scrollTo(0, 0);
          }}
          className="bg-primary/5 dark:bg-primary/10 hover:bg-primary text-primary hover:text-white border border-primary/20 px-10 py-3 rounded-full mt-10 font-bold transition-all duration-300 shadow-sm text-sm"
        >
          View More Specialists
        </button>
      )}
    </div>
  );
};

export default RelatedDoctors;
