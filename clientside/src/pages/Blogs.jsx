import React, { useState } from "react";
import { healthBlogs } from "../data/hospitalData";
import { useNavigate } from "react-router-dom";

const Blogs = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = healthBlogs.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12 text-slate-800 dark:text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-slate-100 dark:border-darkborder/50 pb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
            Health & Wellness Articles
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
            Medical Insights & News
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Expert medical advice, healthy living tips, and medical breakthroughs authored by our senior specialists.
          </p>
        </div>

        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Search medical articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-darkcard px-4 py-3 rounded-2xl border border-gray-200 dark:border-darkborder outline-none focus:border-primary text-sm font-semibold shadow-sm"
          />
        </div>
      </div>

      {/* Blogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filtered.map((blog) => (
          <div
            key={blog.id}
            onClick={() => navigate(`/blog/${blog.id}`)}
            className="group bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="h-48 overflow-hidden relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  {blog.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
                  <span>{blog.date}</span>
                  <span>•</span>
                  <span>{blog.readTime}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {blog.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-slate-50 dark:border-darkborder/30 mt-4 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">{blog.author}</span>
              <span className="text-primary font-bold group-hover:underline">Read Article →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
