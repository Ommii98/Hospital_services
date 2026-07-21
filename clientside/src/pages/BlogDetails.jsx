import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { healthBlogs } from "../data/hospitalData";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = healthBlogs.find((b) => b.id === id) || healthBlogs[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-slate-800 dark:text-slate-100">
      <button
        onClick={() => navigate("/blogs")}
        className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-primary transition-colors"
      >
        ← Back to Health Blogs
      </button>

      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
          {blog.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
          {blog.title}
        </h1>
        <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold border-b border-gray-100 dark:border-darkborder/50 pb-6">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
      </div>

      <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-lg">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
      </div>

      <div className="bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-8 sm:p-10 rounded-3xl shadow-sm prose dark:prose-invert max-w-none leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-300">
        {blog.content}
      </div>

      <div className="flex justify-between items-center border-t border-gray-100 dark:border-darkborder/50 pt-6">
        <button
          onClick={() => navigate("/doctors")}
          className="bg-primary hover:bg-primary/95 text-white font-bold px-8 py-3 rounded-2xl text-xs transition-all shadow-md shadow-primary/20"
        >
          Consult Author Doctor
        </button>
        <button
          onClick={() => navigate("/blogs")}
          className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-darkborder text-xs font-bold text-slate-600 dark:text-slate-300"
        >
          View More Articles
        </button>
      </div>
    </div>
  );
};

export default BlogDetails;
