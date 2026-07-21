import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);

  const safeAddress = profileData?.address || { line1: "", line2: "" };

  const updateProfile = async () => {
    setSaving(true);
    try {
      const updateData = {
        address: safeAddress,
        fees: profileData.fees,
        available: profileData.available,
      };

      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { dToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to update profile");
      console.log(error);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    getProfileData();
  }, [dToken]);

  return (
    profileData && (
      <div className="max-w-4xl mx-auto space-y-6 text-slate-800 dark:text-slate-100">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Doctor Profile</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage consultation fee rates, clinic address, and availability toggles.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 sm:p-8 rounded-3xl shadow-sm">
          <div className="flex-shrink-0">
            <img
              className="bg-primary/10 dark:bg-indigo-950/40 w-full sm:max-w-64 rounded-2xl object-cover border border-slate-100 dark:border-darkborder/40"
              src={profileData.image}
              alt={profileData.name}
            />
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{profileData.name}</h3>
              <div className="flex items-center gap-2 mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                <span>{profileData.degree} - {profileData.speciality}</span>
                <span className="px-2.5 py-0.5 text-xs bg-primary/10 text-primary rounded-full">{profileData.experience}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-darkborder/50 pt-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">About Practice</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1">{profileData.about}</p>
            </div>

            <div className="border-t border-gray-100 dark:border-darkborder/50 pt-4 space-y-3">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Consultation Fee</span>
                <div className="mt-1">
                  {isEdit ? (
                    <input
                      type="number"
                      className="bg-slate-50 dark:bg-darkbg px-3 py-1.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-bold text-sm"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          fees: e.target.value,
                        }))
                      }
                      value={profileData.fees}
                    />
                  ) : (
                    <p className="font-extrabold text-slate-900 dark:text-slate-100 text-lg">
                      {currency} {profileData.fees}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinic Address</span>
                <div className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200 space-y-1">
                  {isEdit ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        className="w-full bg-slate-50 dark:bg-darkbg px-3 py-1.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary"
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            address: { ...safeAddress, line1: e.target.value },
                          }))
                        }
                        value={safeAddress.line1}
                        placeholder="Address Line 1"
                      />
                      <input
                        type="text"
                        className="w-full bg-slate-50 dark:bg-darkbg px-3 py-1.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary"
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            address: { ...safeAddress, line2: e.target.value },
                          }))
                        }
                        value={safeAddress.line2}
                        placeholder="Address Line 2"
                      />
                    </div>
                  ) : (
                    <p>
                      {safeAddress.line1}
                      {safeAddress.line2 && <><br />{safeAddress.line2}</>}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  onChange={() =>
                    setProfileData((prev) => ({
                      ...prev,
                      available: !prev.available,
                    }))
                  }
                  checked={profileData.available}
                  type="checkbox"
                  id="availCheck"
                  className="w-4 h-4 text-primary rounded cursor-pointer"
                />
                <label htmlFor="availCheck" className="text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                  Available for Appointments
                </label>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              {isEdit ? (
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsEdit(false)}
                    className="px-5 py-2 rounded-xl border border-gray-200 dark:border-darkborder text-xs font-bold text-slate-500"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={updateProfile}
                    disabled={saving}
                    className="bg-primary hover:bg-primary/95 text-white font-bold px-6 py-2 rounded-xl text-xs transition-all shadow-md shadow-primary/20"
                  >
                    {saving ? "Saving..." : "Save Profile"}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsEdit(true)}
                  className="bg-primary hover:bg-primary/95 text-white font-bold px-6 py-2 rounded-xl text-xs transition-all shadow-md shadow-primary/20"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorProfile;
