import React from "react";

const GalleryLightbox = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white dark:bg-darkcard rounded-3xl overflow-hidden shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center transition-colors"
          aria-label="Close Preview"
        >
          ✕
        </button>

        <div className="aspect-video w-full bg-slate-900 overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary px-3 py-1 bg-primary/10 rounded-full">
              {item.category}
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-2">
              {item.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-darkborder text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-darkborder/40"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryLightbox;
