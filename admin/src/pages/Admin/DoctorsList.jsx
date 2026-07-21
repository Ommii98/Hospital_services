import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } =
    useContext(AdminContext);

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.speciality.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Doctors Directory</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage registered healthcare providers and toggle practice availability.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search doctor or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-darkcard text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-sm font-medium shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6 pt-2">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((item, index) => (
            <div
              className="group bg-white dark:bg-darkcard border border-slate-100 dark:border-darkborder/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              key={index}
            >
              <div className="aspect-[4/3] bg-indigo-50 dark:bg-slate-900/50 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                  alt={item.name}
                />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-xs font-semibold text-primary">{item.speciality}</p>
                <div className="pt-2 border-t border-slate-100 dark:border-darkborder/40 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">Availability</span>
                  <div className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      onChange={() => changeAvailability(item._id)}
                      type="checkbox"
                      checked={item.available}
                      id={`avail-${item._id}`}
                      className="w-4 h-4 text-primary rounded cursor-pointer"
                    />
                    <label htmlFor={`avail-${item._id}`} className="font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                      {item.available ? "Active" : "Off"}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center bg-white dark:bg-darkcard border border-dashed border-gray-200 dark:border-darkborder rounded-3xl p-6">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">No doctors match the search filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsList;
