import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);

  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  const filtered = [...appointments]
    .reverse()
    .filter((item) =>
      item.userData.name.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Doctor Appointments</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Review scheduled patient visits and complete or cancel appointments.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-darkcard text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-sm font-medium shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-[0.5fr_2.5fr_1.5fr_1fr_2.5fr_1fr_1.5fr] gap-4 py-4 px-6 border-b border-gray-100 dark:border-darkborder/50 bg-slate-50/50 dark:bg-darkbg/50 font-bold text-xs uppercase tracking-wider text-slate-400">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p className="text-right">Action</p>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-100 dark:divide-darkborder/40">
          {filtered.length > 0 ? (
            filtered.map((item, index) => (
              <div
                className="flex flex-col md:grid md:grid-cols-[0.5fr_2.5fr_1.5fr_1fr_2.5fr_1fr_1.5fr] gap-4 items-start md:items-center text-sm py-4 px-6 hover:bg-slate-50 dark:hover:bg-darkborder/20 transition-colors"
                key={index}
              >
                <p className="hidden md:block text-slate-400 font-bold text-xs">{index + 1}</p>

                {/* Patient */}
                <div className="flex items-center gap-3">
                  <img
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/10"
                    src={item.userData.image}
                    alt={item.userData.name}
                  />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">{item.userData.name}</p>
                    <p className="text-xs text-slate-400 md:hidden font-medium">Age: {calculateAge(item.userData.dob)}</p>
                  </div>
                </div>

                {/* Payment Badge */}
                <div>
                  <span
                    className={`text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                      item.payment
                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/40"
                        : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/40"
                    }`}
                  >
                    {item.payment ? "ONLINE" : "CASH"}
                  </span>
                </div>

                {/* Age */}
                <p className="hidden md:block font-semibold text-slate-600 dark:text-slate-300">{calculateAge(item.userData.dob)}</p>

                {/* Date & Time */}
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>{slotDateFormat(item.slotDate)}</span> | <span className="text-primary font-bold">{item.slotTime}</span>
                </div>

                {/* Fees */}
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  {currency}{item.amount}
                </p>

                {/* Actions */}
                <div className="md:text-right w-full md:w-auto">
                  {item.cancelled ? (
                    <span className="inline-block text-rose-500 text-xs font-bold bg-rose-50 dark:bg-rose-950/20 px-3 py-1 rounded-full border border-rose-200/50 dark:border-rose-900/40">
                      Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="inline-block text-emerald-500 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-900/40">
                      Completed
                    </span>
                  ) : (
                    <div className="flex items-center md:justify-end gap-2">
                      <button
                        onClick={() => cancelAppointment(item._id)}
                        className="p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-500 transition-colors"
                        title="Cancel Appointment"
                      >
                        <img className="w-6 h-6" src={assets.cancel_icon} alt="Cancel" />
                      </button>
                      <button
                        onClick={() => completeAppointment(item._id)}
                        className="p-1.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-emerald-500 transition-colors"
                        title="Complete Appointment"
                      >
                        <img className="w-6 h-6" src={assets.tick_icon} alt="Complete" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <p className="text-sm font-bold text-slate-400">No appointments found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointments;
