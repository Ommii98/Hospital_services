import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const safeAddress = userData?.address || { line1: "", line2: "" };

  const updateUserProfileData = async () => {
    setSaving(true);
    try {
      const formData = new FormData();

      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(safeAddress));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      if (image) formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    userData && (
      <div className="max-w-2xl mx-auto bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 sm:p-10 rounded-3xl shadow-sm text-slate-800 dark:text-slate-100 transition-all">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start border-b border-slate-100 dark:border-darkborder/50 pb-8">
          {/* Profile Image upload layout */}
          <div className="relative">
            {isEdit ? (
              <label htmlFor="image" className="cursor-pointer group block">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-dashed border-gray-300 dark:border-darkborder/80 group-hover:border-primary transition-all flex items-center justify-center bg-slate-50 dark:bg-darkbg">
                  <img
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-40 transition-opacity"
                    src={image ? URL.createObjectURL(image) : userData.image}
                    alt="Upload preview"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-semibold text-primary">
                    <img className="w-8 mb-1" src={assets.upload_icon} alt="" />
                    <span>Upload</span>
                  </div>
                </div>
                <input
                  onChange={(e) => setImage(e.target.files[0])}
                  type="file"
                  id="image"
                  hidden
                />
              </label>
            ) : (
              <img
                className="w-32 h-32 rounded-full object-cover border-2 border-slate-100 dark:border-darkborder/50"
                src={userData.image}
                alt={userData.name}
              />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left space-y-4">
            <div>
              {isEdit ? (
                <input
                  className="bg-slate-50 dark:bg-darkbg text-2xl sm:text-3xl font-bold px-3 py-1.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-slate-800 dark:text-slate-100 w-full max-w-sm"
                  type="text"
                  value={userData.name}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  required
                />
              ) : (
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                  {userData.name}
                </h2>
              )}
              <p className="text-sm font-semibold text-slate-400 mt-1">Patient Account</p>
            </div>
          </div>
        </div>

        {/* Info Grid lists */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Left section: Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b pb-2 border-slate-50 dark:border-darkborder/30">
              Contact Information
            </h3>
            <div className="space-y-3.5 text-sm">
              <div>
                <p className="text-xs font-semibold text-slate-400 mb-1">Email ID</p>
                <p className="font-semibold text-primary">{userData.email}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-400 mb-1">Phone Number</p>
                {isEdit ? (
                  <input
                    className="w-full bg-slate-50 dark:bg-darkbg px-3 py-2 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-slate-800 dark:text-slate-100 font-semibold"
                    type="text"
                    value={userData.phone}
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, phone: e.target.value }))
                    }
                  />
                ) : (
                  <p className="font-semibold text-slate-700 dark:text-slate-200">{userData.phone}</p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-400 mb-1">Address Details</p>
                {isEdit ? (
                  <div className="space-y-2">
                    <input
                      className="w-full bg-slate-50 dark:bg-darkbg px-3 py-2 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-slate-800 dark:text-slate-100 font-semibold"
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: { ...safeAddress, line1: e.target.value },
                        }))
                      }
                      value={safeAddress.line1}
                      placeholder="Address Line 1"
                      type="text"
                    />
                    <input
                      className="w-full bg-slate-50 dark:bg-darkbg px-3 py-2 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-slate-800 dark:text-slate-100 font-semibold"
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: { ...safeAddress, line2: e.target.value },
                        }))
                      }
                      value={safeAddress.line2}
                      placeholder="Address Line 2"
                      type="text"
                    />
                  </div>
                ) : (
                  <p className="font-semibold text-slate-700 dark:text-slate-200">
                    {safeAddress.line1 || "No Address Set"}
                    {safeAddress.line2 && <><br />{safeAddress.line2}</>}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right section: Basic Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b pb-2 border-slate-50 dark:border-darkborder/30">
              Basic Information
            </h3>
            <div className="space-y-3.5 text-sm">
              <div>
                <p className="text-xs font-semibold text-slate-400 mb-1">Gender</p>
                {isEdit ? (
                  <select
                    className="w-full bg-slate-50 dark:bg-darkbg px-3 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-slate-800 dark:text-slate-100 font-semibold cursor-pointer"
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, gender: e.target.value }))
                    }
                    value={userData.gender}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Not Selected">Not Selected</option>
                  </select>
                ) : (
                  <p className="font-semibold text-slate-700 dark:text-slate-200">{userData.gender}</p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-400 mb-1">Date of Birth</p>
                {isEdit ? (
                  <input
                    className="w-full bg-slate-50 dark:bg-darkbg px-3 py-2 rounded-xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-slate-800 dark:text-slate-100 font-semibold cursor-pointer"
                    type="date"
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, dob: e.target.value }))
                    }
                    value={userData.dob === "Not Selected" ? "" : userData.dob}
                  />
                ) : (
                  <p className="font-semibold text-slate-700 dark:text-slate-200">{userData.dob}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Buttons footer */}
        <div className="mt-12 flex justify-end border-t border-slate-100 dark:border-darkborder/50 pt-6">
          {isEdit ? (
            <div className="flex gap-4">
              <button
                className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-darkborder/30 transition-all text-xs"
                onClick={() => {
                  setIsEdit(false);
                  setImage(false);
                }}
              >
                Cancel
              </button>
              <button
                className="bg-primary hover:bg-primary/95 text-white font-bold px-8 py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 text-xs flex items-center gap-2"
                onClick={updateUserProfileData}
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          ) : (
            <button
              className="bg-primary hover:bg-primary/95 text-white font-bold px-8 py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 text-xs"
              onClick={() => setIsEdit(true)}
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    )
  );
};

export default MyProfile;
