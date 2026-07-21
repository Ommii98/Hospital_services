import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment } =
    useContext(AdminContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  const filtered = appointments.filter(
    (item) =>
      item.userData.name.toLowerCase().includes(search.toLowerCase()) ||
      item.docData.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">All Appointments</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Global audit logs of all patient bookings across all registered doctors.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search patient or doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-darkcard text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-sm font-medium shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm">
        {/* Table Header for medium/large viewports */}
        <div className="hidden md:grid grid-cols-[0.5fr_2.5fr_1fr_2.5fr_2.5fr_1fr_1.5fr] gap-4 py-4 px-6 border-b border-gray-100 dark:border-darkborder/50 bg-slate-50/50 dark:bg-darkbg/50 font-bold text-xs uppercase tracking-wider text-slate-400">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p className="text-right">Actions</p>
        </div>

        {/* Rows List */}
        <div className="divide-y divide-gray-100 dark:divide-darkborder/40">
          {filtered.length > 0 ? (
            filtered.map((item, index) => (
              <div
                className="flex flex-col md:grid md:grid-cols-[0.5fr_2.5fr_1fr_2.5fr_2.5fr_1fr_1.5fr] gap-4 items-start md:items-center text-sm py-4 px-6 hover:bg-slate-50 dark:hover:bg-darkborder/20 transition-colors"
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

                {/* Age */}
                <p className="hidden md:block font-semibold text-slate-600 dark:text-slate-300">{calculateAge(item.userData.dob)}</p>

                {/* Date & Time */}
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>{slotDateFormat(item.slotDate)}</span> | <span className="text-primary font-bold">{item.slotTime}</span>
                </div>

                {/* Doctor */}
                <div className="flex items-center gap-2">
                  <img
                    className="w-7 h-7 rounded-full object-cover bg-slate-100"
                    src={item.docData.image}
                    alt={item.docData.name}
                  />
                  <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs">{item.docData.name}</p>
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
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-500 transition-colors"
                      title="Cancel Appointment"
                    >
                      <img className="w-6 h-6" src={assets.cancel_icon} alt="Cancel" />
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <p className="text-sm font-bold text-slate-400">No appointments found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllAppointments;
