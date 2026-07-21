import React, { useState } from "react";
import Header from "../components/Header";
import SpecialityMenu from "../components/SpecialityMenu";
import TopDoctors from "../components/TopDoctors";
import Banner from "../components/Banner";
import {
  hospitalStats,
  departments,
  healthPackages,
  ceoMessage,
  hospitalGallery,
  hospitalFaqs,
  healthBlogs,
} from "../data/hospitalData";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [searchDoctor, setSearchDoctor] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchDoctor.trim()) {
      navigate(`/doctors?search=${encodeURIComponent(searchDoctor.trim())}`);
    } else {
      navigate("/doctors");
    }
  };

  return (
    <div className="space-y-16 text-slate-800 dark:text-slate-100">
      {/* 1. Main Animated Hero Banner */}
      <Header />

      {/* 2. 24/7 Emergency & Search Action Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-800">
        <div className="flex items-center gap-4 text-center lg:text-left">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/20 text-amber-400 flex items-center justify-center text-3xl font-black flex-shrink-0 animate-pulse">
            🚨
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">24/7 Emergency Trauma Unit</span>
            <h3 className="text-xl sm:text-2xl font-black">Need Immediate Medical Help?</h3>
            <p className="text-xs text-indigo-200 mt-0.5">Call our cardiac ambulance and trauma triage hotline: <strong>(415) 555-0132</strong></p>
          </div>
        </div>

        {/* Live Search Input */}
        <form onSubmit={handleSearchSubmit} className="w-full lg:w-96 flex gap-2">
          <input
            type="text"
            placeholder="Search doctor or specialty..."
            value={searchDoctor}
            onChange={(e) => setSearchDoctor(e.target.value)}
            className="w-full bg-slate-800/80 text-white text-xs px-4 py-3 rounded-2xl border border-slate-700 outline-none focus:border-primary font-semibold"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary/90 text-white font-bold text-xs px-6 py-3 rounded-2xl transition-all shadow-md flex-shrink-0"
          >
            Search
          </button>
        </form>
      </div>

      {/* 3. Interactive Hospital Statistics Counter Bar */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {hospitalStats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl text-center shadow-sm space-y-1 hover:border-primary/40 transition-all"
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">{stat.count}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* 4. Speciality Menu Selector */}
      <SpecialityMenu />

      {/* 5. Featured Medical Departments Directory */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-darkborder/50 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
              Multidisciplinary Care
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-2">
              Featured Medical Departments
            </h2>
          </div>
          <button
            onClick={() => navigate("/departments")}
            className="text-xs font-bold text-primary hover:underline"
          >
            Explore All Departments →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.slice(0, 4).map((dep) => (
            <div
              key={dep.id}
              className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-primary flex items-center justify-center text-2xl font-bold">
                  {dep.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{dep.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">{dep.shortDesc}</p>
              </div>

              <button
                onClick={() => navigate(`/doctors/${dep.specialityTag}`)}
                className="mt-6 w-full bg-slate-50 dark:bg-darkbg hover:bg-primary hover:text-white dark:hover:bg-primary text-slate-700 dark:text-slate-300 font-bold py-2.5 rounded-xl text-xs transition-all"
              >
                View Specialists
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Top Doctors List */}
      <TopDoctors />

      {/* 7. Health Checkup Packages Preview */}
      <div className="space-y-8 bg-slate-50 dark:bg-darkbg/40 p-8 sm:p-12 rounded-3xl border border-gray-100 dark:border-darkborder/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
              Preventive Screening
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-2">
              Popular Health Packages
            </h2>
          </div>
          <button
            onClick={() => navigate("/health-packages")}
            className="text-xs font-bold text-primary hover:underline"
          >
            View All Packages →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {healthPackages.slice(0, 3).map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl p-6 shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{pkg.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900 dark:text-slate-100">${pkg.price}</span>
                  <span className="text-xs text-slate-400 line-through">${pkg.originalPrice}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {pkg.tests.slice(0, 4).map((test, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-primary font-bold">✓</span> {test}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => navigate("/health-packages")}
                className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-md shadow-primary/20 mt-4"
              >
                Book Package
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 8. CEO Statement */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center gap-8 border border-slate-800">
        <img
          src={ceoMessage.image}
          alt={ceoMessage.name}
          className="w-32 h-32 rounded-full object-cover border-4 border-primary/40 shadow-xl flex-shrink-0"
        />
        <div className="space-y-3 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Executive Leadership Statement</span>
          <p className="text-base sm:text-lg font-bold italic text-indigo-100">"{ceoMessage.quote}"</p>
          <div>
            <h4 className="font-bold text-sm text-white">{ceoMessage.name}</h4>
            <p className="text-xs text-indigo-300">{ceoMessage.title}</p>
          </div>
        </div>
      </div>

      {/* 9. Hospital Infrastructure Gallery Preview */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Infrastructure & Suites</h2>
          <button onClick={() => navigate("/gallery")} className="text-xs font-bold text-primary hover:underline">
            View Gallery →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {hospitalGallery.slice(0, 3).map((item) => (
            <div key={item.id} className="aspect-video rounded-3xl overflow-hidden shadow-sm relative group cursor-pointer" onClick={() => navigate("/gallery")}>
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                <p className="text-xs font-bold text-white">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 10. FAQ Accordion Section */}
      <div className="space-y-6 max-w-3xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            Patient Support & Guidelines
          </h2>
        </div>

        <div className="space-y-3">
          {hospitalFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-2xl overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center justify-between"
              >
                <span>{faq.question}</span>
                <span className="text-primary text-lg">{openFaq === idx ? "−" : "+"}</span>
              </button>

              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-darkborder/30 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 11. Latest Health News & Blogs */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Health News & Medical Blogs</h2>
          <button onClick={() => navigate("/blogs")} className="text-xs font-bold text-primary hover:underline">
            View All Articles →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {healthBlogs.slice(0, 3).map((blog) => (
            <div
              key={blog.id}
              onClick={() => navigate(`/blog/${blog.id}`)}
              className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3 p-5"
            >
              <div className="h-40 rounded-2xl overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
              </div>
              <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full uppercase">
                {blog.category}
              </span>
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 line-clamp-2">{blog.title}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* 12. Bottom CTA Banner */}
      <Banner />
    </div>
  );
};

export default Home;
