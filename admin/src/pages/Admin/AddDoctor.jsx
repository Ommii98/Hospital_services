import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!docImg) {
      return toast.error("Doctor profile picture is required");
    }

    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", Number(fees));
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 })
      );

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setDocImg(false);
        setName("");
        setEmail("");
        setPassword("");
        setFees("");
        setAbout("");
        setDegree("");
        setAddress1("");
        setAddress2("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to add doctor");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="max-w-4xl mx-auto space-y-6 text-slate-800 dark:text-slate-100">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Add New Doctor</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Register a medical practitioner to make their slots available to patients.</p>
      </div>

      <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 sm:p-10 rounded-3xl shadow-sm space-y-8">
        {/* Upload Image Section */}
        <div className="flex items-center gap-4 border-b border-gray-100 dark:border-darkborder/50 pb-6">
          <label htmlFor="doc-img" className="cursor-pointer group">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-300 dark:border-darkborder/80 group-hover:border-primary transition-all flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-darkbg relative">
              <img
                className="w-full h-full object-cover group-hover:opacity-75 transition-opacity"
                src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                alt="Upload preview"
              />
            </div>
            <input
              onChange={(e) => setDocImg(e.target.files[0])}
              type="file"
              id="doc-img"
              hidden
            />
          </label>
          <div>
            <p className="font-bold text-sm text-slate-900 dark:text-slate-100">Upload Profile Photo</p>
            <p className="text-xs text-slate-400 mt-0.5">JPG, PNG or WEBP up to 5MB</p>
          </div>
        </div>

        {/* Inputs Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          {/* Left Form Column */}
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Doctor Full Name</label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
                type="text"
                placeholder="Dr. Jane Doe"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Doctor Email</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
                type="email"
                placeholder="doctor@prescripto.com"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Account Password</label>
              <div className="relative">
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 pl-4 pr-12 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary transition-all font-semibold"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Experience</label>
                <select
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                  className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-3 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold cursor-pointer"
                >
                  {[...Array(15)].map((_, i) => (
                    <option key={i} value={`${i + 1} Year`}>{`${i + 1} Year`}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fees ($)</label>
                <input
                  onChange={(e) => setFees(e.target.value)}
                  value={fees}
                  className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                  type="number"
                  placeholder="50"
                  required
                />
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Speciality</label>
              <select
                onChange={(e) => setSpeciality(e.target.value)}
                value={speciality}
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold cursor-pointer"
              >
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Education Degrees</label>
              <input
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                type="text"
                placeholder="MBBS, MD"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinic Address</label>
              <input
                onChange={(e) => setAddress1(e.target.value)}
                value={address1}
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                type="text"
                placeholder="Address line 1"
                required
              />
              <input
                onChange={(e) => setAddress2(e.target.value)}
                value={address2}
                className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                type="text"
                placeholder="Address line 2"
                required
              />
            </div>
          </div>
        </div>

        {/* Text Area */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">About Doctor</label>
          <textarea
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            className="w-full bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 p-4 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
            placeholder="Write a brief bio about medical experience and approach..."
            rows={4}
            required
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-darkborder/50">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary/95 text-white font-bold px-10 py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg shadow-primary/20 text-sm flex items-center gap-3"
          >
            {loading ? (
              <>
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Adding Doctor...
              </>
            ) : (
              "Add Doctor Profile"
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddDoctor;
