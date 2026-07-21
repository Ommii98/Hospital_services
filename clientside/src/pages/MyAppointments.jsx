import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData, currencySymbol } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [activePaymentAppointment, setActivePaymentAppointment] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [processingPayment, setProcessingPayment] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVC, setCardCVC] = useState("");

  const months = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return "";
    const dateArray = slotDate.split("_");
    if (dateArray.length < 3) return slotDate;
    return (
      dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    );
  };

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { token },
      });

      if (data.success) {
        setAppointments(data.appointments.reverse());
        console.log(data.appointments);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const handleMockPayment = async (e) => {
    e.preventDefault();
    if (!activePaymentAppointment) return;

    if (paymentMethod === "stripe" && (!cardNumber || !cardExpiry || !cardCVC)) {
      toast.warn("Please fill in card details");
      return;
    }

    setProcessingPayment(true);
    try {
      const endpoint =
        paymentMethod === "stripe"
          ? "/api/user/payment-stripe"
          : "/api/user/payment-razorpay";

      const { data } = await axios.post(
        backendUrl + endpoint,
        { appointmentId: activePaymentAppointment._id },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        setActivePaymentAppointment(null);
        setCardNumber("");
        setCardExpiry("");
        setCardCVC("");
        getUserAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Payment process encountered a failure.");
    } finally {
      setProcessingPayment(false);
    }
  };

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">My Appointments</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Track your scheduled doctor checkups and process payments.</p>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-darkborder/50">
        {appointments.length > 0 ? (
          appointments.map((item, index) => (
            <div
              className="flex flex-col sm:flex-row gap-6 py-6 items-start sm:items-center"
              key={index}
            >
              {/* Doctor Avatar */}
              <div className="flex-shrink-0">
                <img
                  className="w-28 h-28 object-cover bg-indigo-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-darkborder/40"
                  src={item.docData.image}
                  alt={item.docData.name}
                />
              </div>

              {/* Info Details */}
              <div className="flex-1 text-sm space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.docData.name}
                </h3>
                <p className="font-semibold text-primary">{item.docData.speciality}</p>
                <div className="pt-2">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Clinic Address</p>
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-xs mt-0.5">{item.docData.address.line1}</p>
                  {item.docData.address.line2 && (
                    <p className="text-slate-600 dark:text-slate-300 font-medium text-xs">{item.docData.address.line2}</p>
                  )}
                </div>
                <p className="text-xs mt-2 text-slate-600 dark:text-slate-300 pt-1">
                  <span className="text-slate-400 font-bold uppercase tracking-wider mr-2">Schedule:</span>{" "}
                  <span className="font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-darkcard px-2 py-0.5 rounded-lg border border-slate-200/50 dark:border-darkborder/55">
                    {slotDateFormat(item.slotDate)} | {item.slotTime}
                  </span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-row sm:flex-col gap-3 w-full sm:w-auto justify-end">
                {/* Uncancelled and Uncompleted */}
                {!item.cancelled && !item.isCompleted && (
                  <>
                    {!item.payment ? (
                      <button
                        onClick={() => setActivePaymentAppointment(item)}
                        className="flex-1 sm:flex-none text-xs sm:text-sm text-primary font-bold text-center sm:min-w-48 py-2.5 px-4 bg-primary/5 hover:bg-primary hover:text-white border border-primary/20 hover:border-primary rounded-xl transition-all duration-300 shadow-sm"
                      >
                        Pay Online
                      </button>
                    ) : (
                      <button
                        disabled
                        className="flex-1 sm:flex-none text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-bold text-center sm:min-w-48 py-2.5 px-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl cursor-default"
                      >
                        Paid (Simulated)
                      </button>
                    )}
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="flex-1 sm:flex-none text-xs sm:text-sm text-rose-600 hover:text-white font-bold text-center sm:min-w-48 py-2.5 px-4 bg-rose-500/5 hover:bg-rose-600 border border-rose-500/15 hover:border-rose-600 rounded-xl transition-all duration-300 shadow-sm"
                    >
                      Cancel Appointment
                    </button>
                  </>
                )}

                {/* Cancelled badge */}
                {item.cancelled && (
                  <button
                    disabled
                    className="w-full sm:min-w-48 py-2.5 border border-rose-200 dark:border-rose-900/30 rounded-xl text-rose-500 dark:text-rose-400 font-bold text-xs bg-rose-50/20 dark:bg-rose-950/15 cursor-default text-center"
                  >
                    Appointment Cancelled
                  </button>
                )}

                {/* Completed badge */}
                {item.isCompleted && (
                  <button
                    disabled
                    className="w-full sm:min-w-48 py-2.5 border border-emerald-200 dark:border-emerald-900/30 rounded-xl text-emerald-500 dark:text-emerald-400 font-bold text-xs bg-emerald-50/20 dark:bg-emerald-950/15 cursor-default text-center"
                  >
                    Appointment Completed
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-darkcard border border-dashed border-gray-200 dark:border-darkborder rounded-3xl p-6">
            <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No Appointments</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mt-1">
              You do not have any appointments booked. Search for a doctor and book a slot.
            </p>
          </div>
        )}
      </div>

      {/* Simulated Checkout Modal */}
      {activePaymentAppointment && (
        <div className="fixed inset-0 z-50 bg-black/60 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="w-full max-w-md bg-white dark:bg-darkbg rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 dark:border-darkborder relative flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b pb-4 border-gray-100 dark:border-darkborder">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Secure Appointment Checkout</h3>
              <button
                onClick={() => setActivePaymentAppointment(null)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-darkcard text-gray-500 dark:text-gray-400"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Booking Summary */}
            <div className="bg-slate-50 dark:bg-darkcard p-4 rounded-2xl border border-slate-100 dark:border-darkborder/50 text-sm space-y-1.5">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Booking Info</p>
              <p className="font-bold text-slate-950 dark:text-slate-100">{activePaymentAppointment.docData.name}</p>
              <p className="text-xs text-slate-500 font-medium">{activePaymentAppointment.docData.speciality}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold pt-1">
                {slotDateFormat(activePaymentAppointment.slotDate)} at {activePaymentAppointment.slotTime}
              </p>
              <div className="border-t border-gray-200/50 dark:border-darkborder/50 my-2 pt-2 flex justify-between items-center font-bold">
                <span className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Total Amount:</span>
                <span className="text-primary text-base">
                  {currencySymbol}
                  {activePaymentAppointment.amount}
                </span>
              </div>
            </div>

            {/* Payment Method Switcher */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Payment Processor</p>
              <div className="grid grid-cols-2 gap-4">
                <div
                  onClick={() => setPaymentMethod("stripe")}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === "stripe"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-gray-200 dark:border-darkborder bg-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-darkcard"
                  }`}
                >
                  <span className="font-bold text-sm tracking-wide">Stripe</span>
                </div>
                <div
                  onClick={() => setPaymentMethod("razorpay")}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === "razorpay"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-gray-200 dark:border-darkborder bg-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-darkcard"
                  }`}
                >
                  <span className="font-bold text-sm tracking-wide">Razorpay</span>
                </div>
              </div>
            </div>

            {/* Stripe Card details simulation */}
            {paymentMethod === "stripe" && (
              <form onSubmit={handleMockPayment} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Card Number</label>
                  <input
                    type="text"
                    required
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19))}
                    className="w-full bg-slate-50 dark:bg-darkcard text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value.replace(/(\d{2})(\d{2})/, "$1/$2").slice(0, 5))}
                      className="w-full bg-slate-50 dark:bg-darkcard text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold text-center"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">CVC</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      value={cardCVC}
                      onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      className="w-full bg-slate-50 dark:bg-darkcard text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold text-center"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={processingPayment}
                  className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 mt-4 flex items-center justify-center gap-3"
                >
                  {processingPayment ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Processing Payment...
                    </>
                  ) : (
                    `Pay ${currencySymbol}${activePaymentAppointment.amount}`
                  )}
                </button>
              </form>
            )}

            {/* Razorpay quick simulation */}
            {paymentMethod === "razorpay" && (
              <div className="space-y-4">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed text-center">
                  Razorpay simulation executes instantly via standard sandbox credentials. Click compile payment to complete checkout.
                </p>
                <button
                  onClick={handleMockPayment}
                  disabled={processingPayment}
                  className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
                >
                  {processingPayment ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Connecting Razorpay API...
                    </>
                  ) : (
                    `Proceed with Razorpay Checkout (${currencySymbol}${activePaymentAppointment.amount})`
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
