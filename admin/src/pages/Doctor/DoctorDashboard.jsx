import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { RevenueLineChart } from "../../components/AnalyticsCharts";

const DoctorDashboard = () => {
  const {
    dToken,
    dashData,
    getDashData,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);
  const { currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  return (
    dashData && (
      <div className="space-y-8 text-slate-800 dark:text-slate-100">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Doctor Practice Overview</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track your practice earnings, active consultations, and patient visits.</p>
        </div>

        {/* Top Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 bg-white dark:bg-darkcard p-6 rounded-3xl border border-gray-100 dark:border-darkborder/50 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center p-3 text-emerald-500 flex-shrink-0">
              <img className="w-full h-full object-contain" src={assets.earning_icon} alt="Earnings" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {currency} {dashData.earnings}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">Total Earnings</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-darkcard p-6 rounded-3xl border border-gray-100 dark:border-darkborder/50 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center p-3 text-primary flex-shrink-0">
              <img className="w-full h-full object-contain" src={assets.appointments_icon} alt="Appointments" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {dashData.appointments}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">Total Appointments</p>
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
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">Unique Patients</p>
            </div>
          </div>
        </div>

        {/* Practice Revenue Chart */}
        <div>
          <RevenueLineChart currency={currency} />
        </div>

        {/* Latest Bookings List */}
        <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-darkborder/50 bg-slate-50/50 dark:bg-darkbg/50">
            <img className="w-5 h-5 dark:invert" src={assets.list_icon} alt="List" />
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Recent Patient Consultations</h3>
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
                    src={item.userData.image}
                    alt={item.userData.name}
                  />
                  <div>
                    <p className="text-slate-900 dark:text-slate-100 font-bold text-sm">
                      {item.userData.name}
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
                    <div className="flex items-center gap-2">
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
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorDashboard;
