import React, { useState } from "react";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "General Inquiry",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you for contacting Prescripto Hospital. Our medical care team will get back to you within 2 hours.");
    setFormData({ name: "", email: "", phone: "", department: "General Inquiry", message: "" });
  };

  return (
    <div className="space-y-12 text-slate-800 dark:text-slate-100">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
          24/7 Patient Assistance
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Contact Prescripto Hospital
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Reach out for doctor appointments, department extensions, emergency dispatches, or general inquiries.
        </p>
      </div>

      {/* Grid: Form & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-8 sm:p-10 rounded-3xl shadow-sm space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-400 mt-1">Our administrative and triage team is ready to respond.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-slate-50 dark:bg-darkbg px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="example@mail.com"
                  className="w-full bg-slate-50 dark:bg-darkbg px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-slate-50 dark:bg-darkbg px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Target Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-darkbg px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold cursor-pointer"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Emergency Care">Emergency Care</option>
                  <option value="Billing & Insurance">Billing & Insurance</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Inquiry Message</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can our clinical staff assist you today?"
                className="w-full bg-slate-50 dark:bg-darkbg p-4 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary font-semibold"
              />
            </div>

            <button
              type="submit"
              className="bg-primary hover:bg-primary/95 text-white font-bold px-8 py-3.5 rounded-2xl transition-all shadow-md shadow-primary/20 text-xs"
            >
              Submit Hospital Inquiry
            </button>
          </form>
        </div>

        {/* Emergency & Address Cards */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-6 text-white space-y-3 shadow-lg">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">24/7 Trauma Dispatch</span>
            <h4 className="text-xl font-bold">Emergency Hotline</h4>
            <p className="text-xs text-indigo-200">Call immediately for cardiac ambulance or emergency trauma care.</p>
            <p className="text-2xl font-black text-amber-400 pt-2">(415) 555-0132</p>
          </div>

          <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl space-y-4 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100 border-b border-gray-100 dark:border-darkborder/50 pb-2">
              Hospital Office & Hours
            </h4>
            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
              <p>📍 <strong>Address:</strong> 54709 Willms Station Suite 350, Washington, USA</p>
              <p>✉️ <strong>Email:</strong> support@prescriptohospital.com</p>
              <p>🕒 <strong>Emergency:</strong> Open 24/7 / 365 Days</p>
              <p>🕒 <strong>OPD Timings:</strong> Mon - Sat: 8:00 AM - 8:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Google Maps */}
      <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-4 rounded-3xl shadow-sm overflow-hidden">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 px-4 py-2">Hospital Location Map</h3>
        <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-darkbg">
          <iframe
            title="Hospital Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093747!2d-122.41941550000001!3d37.774929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m3!1s0x8085808580858085%3A0x0!2zMzfCsDQ2Jz2OSyAxMjLCsDI1JzA5LjlX!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus"
            className="w-full h-full border-0 filter dark:invert dark:hue-rotate-180"
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
