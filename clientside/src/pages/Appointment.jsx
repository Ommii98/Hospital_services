import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const navigate = useNavigate();

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [loadingSlots, setLoadingSlots] = useState(true);

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
  };

  const getAvailableSlots = async () => {
    if (!docInfo) return;
    setLoadingSlots(true);
    setDocSlots([]);

    let today = new Date();

    const tempSlots = [];
    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();

        const slotDate = day + "_" + month + "_" + year;
        const slotTimeVal = formattedTime;

        const isSlotAvailable =
          docInfo.slots_booked[slotDate] &&
          docInfo.slots_booked[slotDate].includes(slotTimeVal)
            ? false
            : true;

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      tempSlots.push({
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + i),
        slots: timeSlots,
      });
    }

    setDocSlots(tempSlots);
    setLoadingSlots(false);
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    if (!docSlots[slotIndex] || docSlots[slotIndex].slots.length === 0) {
      toast.warn("No slots available on the selected date");
      return;
    }

    if (!slotTime) {
      toast.warn("Please select a time slot");
      return;
    }

    try {
      const date = docSlots[slotIndex].date;

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  return (
    docInfo && (
      <div className="space-y-8 text-slate-800 dark:text-slate-100">
        {/* Doctor Details */}
        <div className="flex flex-col sm:flex-row gap-6 bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 sm:p-8 rounded-3xl shadow-sm">
          <div className="flex-shrink-0">
            <img
              className="bg-primary/10 dark:bg-indigo-950/40 w-full sm:max-w-64 rounded-2xl object-cover border border-slate-100 dark:border-darkborder/40"
              src={docInfo.image}
              alt={docInfo.name}
            />
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {docInfo.name}
              </h2>
              <img className="w-5" src={assets.verified_icon} alt="Verified" />
            </div>

            <div className="flex items-center gap-2 text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2 font-medium">
              <p>
                {docInfo.degree} - {docInfo.speciality}
              </p>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-primary/10 dark:bg-primary/20 text-primary rounded-full">
                {docInfo.experience} Experience
              </span>
            </div>

            <div className="mt-6 border-t border-gray-100 dark:border-darkborder/50 pt-4">
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                About
                <img className="w-4 h-4 opacity-70" src={assets.info_icon} alt="Info" />
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed max-w-xl">
                {docInfo.about}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-darkborder/50">
              <p className="text-slate-500 dark:text-slate-400 font-semibold">
                Consultation Fee:{" "}
                <span className="text-slate-800 dark:text-slate-100 font-extrabold text-lg">
                  {currencySymbol}
                  {docInfo.fees}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Booking Slots */}
        <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 sm:p-8 rounded-3xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-wide uppercase">Select Booking Slot</h3>
          
          {loadingSlots ? (
            <div className="flex gap-4 py-8 items-center justify-center">
              <span className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
              <p className="text-sm font-medium text-slate-500">Loading slots...</p>
            </div>
          ) : (
            <div className="space-y-6 mt-6">
              {/* Date Scroll Picker */}
              <div className="flex gap-3 items-center w-full overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-800">
                {docSlots.map((item, index) => (
                  <div
                    onClick={() => {
                      setSlotIndex(index);
                      setSlotTime("");
                    }}
                    className={`text-center py-4 px-4 min-w-16 rounded-2xl cursor-pointer transition-all duration-300 ${
                      slotIndex === index
                        ? "bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]"
                        : "border border-gray-100 dark:border-darkborder hover:bg-slate-50 dark:hover:bg-darkborder/30 text-slate-600 dark:text-slate-300"
                    }`}
                    key={index}
                  >
                    <p className="text-xs uppercase tracking-wide opacity-80 font-bold">
                      {daysOfWeek[item.date.getDay()]}
                    </p>
                    <p className="text-lg font-extrabold mt-1">{item.date.getDate()}</p>
                  </div>
                ))}
              </div>

              {/* Time Slots Picker */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {docSlots[slotIndex]?.slots.length > 0 ? (
                  docSlots[slotIndex].slots.map((item, index) => (
                    <button
                      onClick={() => setSlotTime(item.time)}
                      className={`text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer transition-all duration-300 border ${
                        item.time === slotTime
                          ? "bg-primary text-white border-primary shadow-md shadow-primary/10"
                          : "bg-white dark:bg-darkbg text-slate-500 dark:text-slate-400 border-gray-200 dark:border-darkborder hover:bg-slate-50 dark:hover:bg-darkborder/50"
                      }`}
                      key={index}
                    >
                      {item.time.toLowerCase()}
                    </button>
                  ))
                ) : (
                  <div className="w-full flex items-center gap-2 p-4 bg-red-50/50 dark:bg-red-950/10 border border-dashed border-red-200 dark:border-red-900/50 rounded-2xl text-red-600 dark:text-red-400">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    <p className="text-sm font-semibold">No booking slots available on this date. Please pick another day.</p>
                  </div>
                )}
              </div>

              {/* Action Booking Button */}
              <div className="pt-4">
                <button
                  onClick={bookAppointment}
                  className="bg-primary hover:bg-primary/95 text-white font-bold px-12 py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 text-sm"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Listing Related Doctors */}
        <div className="border-t border-gray-200/50 dark:border-darkborder/50 pt-10">
          <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
        </div>
      </div>
    )
  );
};

export default Appointment;
