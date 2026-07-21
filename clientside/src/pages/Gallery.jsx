import React, { useState } from "react";
import { hospitalGallery } from "../data/hospitalData";
import GalleryLightbox from "../components/GalleryLightbox";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = ["All", "Hospital", "Operation Theatre", "ICU", "Patient Rooms", "Equipment"];

  const filtered = activeTab === "All"
    ? hospitalGallery
    : hospitalGallery.filter((item) => item.category === activeTab);

  return (
    <div className="space-y-12 text-slate-800 dark:text-slate-100">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
          Hospital Infrastructure
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Facility Photo Gallery
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Take a virtual tour of our modern patient suites, robotic operating theatres, and 3T MRI diagnostic bays.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
              activeTab === cat
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightboxItem(item)}
            className="group relative bg-white dark:bg-darkcard rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/3]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/20 backdrop-blur-md px-2.5 py-1 rounded-full w-max">
                {item.category}
              </span>
              <h3 className="text-base font-bold text-white mt-2">{item.title}</h3>
              <p className="text-xs text-slate-300 mt-1">Click to enlarge 🔍</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal Component */}
      <GalleryLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
};

export default Gallery;
