import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchName = searchParams.get("search") || "";

  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchName);

  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    let temp = doctors;
    if (speciality) {
      temp = temp.filter((doc) => doc.speciality.toLowerCase() === speciality.toLowerCase());
    }
    if (searchName) {
      temp = temp.filter((doc) => doc.name.toLowerCase().includes(searchName.toLowerCase()));
    }
    setFilterDoc(temp);
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality, searchName]);

  useEffect(() => {
    setSearchTerm(searchName);
  }, [searchName]);

  const handleSearchChange = (val) => {
    setSearchTerm(val);
    if (val) {
      setSearchParams({ search: val });
    } else {
      setSearchParams({});
    }
  };

  const specialities = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Meet Our Specialists</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm sm:text-base">Browse and filter doctors by specialization or search by name.</p>
      </div>

      {/* Search and Mobile filter button */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search doctor by name..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full bg-white dark:bg-darkcard text-slate-800 dark:text-slate-100 pl-12 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium text-sm shadow-sm"
          />
        </div>

        <button
          className={`w-full sm:w-auto py-2.5 px-6 border border-gray-200 dark:border-darkborder rounded-xl text-sm font-semibold transition-all sm:hidden flex items-center justify-center gap-2 ${
            showFilter ? "bg-primary text-white" : "bg-white dark:bg-darkcard"
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
          Filters
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-start gap-8 mt-6">
        {/* Specialities sidebar list */}
        <div
          className={`flex-col gap-3 w-full sm:w-64 text-sm font-medium ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}
        >
          {specialities.map((item, idx) => {
            const isActive = speciality && speciality.toLowerCase() === item.toLowerCase();
            return (
              <p
                key={idx}
                onClick={() =>
                  isActive
                    ? navigate(searchName ? `/doctors?search=${searchName}` : "/doctors")
                    : navigate(searchName ? `/doctors/${item}?search=${searchName}` : `/doctors/${item}`)
                }
                className={`pl-4 py-3 border border-gray-200 dark:border-darkborder/50 rounded-xl transition-all cursor-pointer shadow-sm ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-primary/10"
                    : "bg-white dark:bg-darkcard text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-darkborder/30"
                }`}
              >
                {item}
              </p>
            );
          })}
        </div>

        {/* Doctor Grid cards */}
        <div className="flex-1 w-full">
          {filterDoc.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6">
              {filterDoc.map((item, index) => (
                <div
                  onClick={() => navigate(`/appointment/${item._id}`)}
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
                    <div className="flex items-center gap-2 mb-1.5">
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
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-darkcard border border-dashed border-gray-200 dark:border-darkborder rounded-3xl p-6">
              <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No Doctors Found</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mt-1">
                We couldn't find any doctor matching your search filters. Try typing a different name or clearing selection.
              </p>
              <button
                onClick={() => {
                  setSearchParams({});
                  navigate("/doctors");
                }}
                className="mt-6 bg-primary hover:bg-primary/95 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md transition-all"
              >
                Clear Search filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
