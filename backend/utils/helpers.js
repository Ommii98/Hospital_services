import doctorModel from "../models/doctorModel.js";

/**
 * Safely parse JSON strings, returning fallback value on failure.
 * @param {string|object} val
 * @param {object} fallback
 * @returns {object}
 */
export const parseSafeJSON = (val, fallback = {}) => {
  if (!val) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch (e) {
    return fallback;
  }
};

/**
 * Release a booked slot for a doctor
 * @param {string} docId
 * @param {string} slotDate
 * @param {string} slotTime
 * @returns {Promise<boolean>}
 */
export const releaseDoctorSlot = async (docId, slotDate, slotTime) => {
  try {
    const doctorData = await doctorModel.findById(docId);
    if (!doctorData) return false;

    let slots_booked = doctorData.slots_booked || {};
    if (slots_booked[slotDate]) {
      slots_booked[slotDate] = slots_booked[slotDate].filter(
        (e) => e !== slotTime
      );
      await doctorModel.findByIdAndUpdate(docId, { slots_booked });
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error releasing slot:", error);
    return false;
  }
};
