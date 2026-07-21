import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { RevenueLineChart, SpecialitiesBarChart } from "../../components/AnalyticsCharts";

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } =
    useContext(AdminContext);

  const { slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken]);

  return (
    dashData && (
      <div className="space-y-8 text-slate-800 dark:text-slate-100">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">System Overview</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Real-time statistics and analytics for doctor appointments and patient care.</p>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 bg-white dark:bg-darkcard p-6 rounded-3xl border border-gray-100 dark:border-darkborder/50 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center p-3 text-primary flex-shrink-0">
              <img className="w-full h-full object-contain" src={assets.doctor_icon} alt="Doctors" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {dashData.doctors}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">Total Doctors</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-darkcard p-6 rounded-3xl border border-gray-100 dark:border-darkborder/50 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center p-3 text-emerald-500 flex-shrink-0">
              <img className="w-full h-full object-contain" src={assets.appointments_icon} alt="Appointments" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {dashData.appointments}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">Appointments</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-darkcard p-6 rounded-3xl border border-gray-100 dark:border-darkborder/50 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-amber-50 dark:bg-amber-950/40 rounded-2xl flex items-center justify-center p-3 text-amber-500 flex-shrink-0">
              <img className="w-full h-full object-contain" src={assets.patients_icon} alt="Patients" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {dashData.patients}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">Total Patients</p>
            </div>
          </div>
        </div>

        {/* Analytics Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RevenueLineChart currency={currency} />
          </div>
          <div>
            <SpecialitiesBarChart />
          </div>
        </div>

        {/* Latest Bookings List */}
        <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-darkborder/50 bg-slate-50/50 dark:bg-darkbg/50">
            <img className="w-5 h-5 dark:invert" src={assets.list_icon} alt="List" />
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Latest Bookings</h3>
          </div>

          <div className="divide-y divide-gray-100 dark:divide-darkborder/40">
            {dashData.latestAppointments.map((item, index) => (
              <div
                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-darkborder/20 transition-colors"
                key={index}
              >
                <div className="flex items-center gap-3">
                  <img
                    className="rounded-full w-10 h-10 object-cover ring-2 ring-primary/10"
                    src={item.docData.image}
                    alt={item.docData.name}
                  />
                  <div>
                    <p className="text-slate-900 dark:text-slate-100 font-bold text-sm">
                      {item.docData.name}
                    </p>
                    <p className="text-slate-400 text-xs font-medium">
                      Booking: {slotDateFormat(item.slotDate)} at {item.slotTime}
                    </p>
                  </div>
                </div>

                <div>
                  {item.cancelled ? (
                    <span className="text-rose-500 text-xs font-bold bg-rose-50 dark:bg-rose-950/20 px-3 py-1 rounded-full border border-rose-200/50 dark:border-rose-900/40">
                      Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="text-emerald-500 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-900/40">
                      Completed
                    </span>
                  ) : (
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                      title="Cancel appointment"
                    >
                      <img className="w-5 h-5" src={assets.cancel_icon} alt="Cancel" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default Dashboard;
