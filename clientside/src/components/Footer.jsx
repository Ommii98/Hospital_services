import React from "react";
import { assets } from "../assets/assets";
import { accreditations } from "../data/hospitalData";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-20 bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Accreditation Badges Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-10 border-b border-slate-800">
          {accreditations.map((badge) => (
            <div
              key={badge.id}
              className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-black text-lg">
                ✓
              </div>
              <div>
                <p className="text-xs font-bold text-slate-100">{badge.name}</p>
                <p className="text-[11px] text-slate-400">{badge.badge}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Column 1: Hospital Info */}
          <div className="space-y-4 md:col-span-1">
            <img className="w-40 brightness-0 invert" src={assets.logo} alt="Prescripto Hospital" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Prescripto Hospital is a multi-specialty tertiary care healthcare institution dedicated to medical excellence, patient safety, and compassionate clinical care.
            </p>
            <div className="pt-2 text-xs font-bold text-amber-400">
              🚨 Emergency 24/7: (415) 555-0132
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-100">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Hospital</Link></li>
              <li><Link to="/departments" className="hover:text-primary transition-colors">Medical Departments</Link></li>
              <li><Link to="/doctors" className="hover:text-primary transition-colors">Find a Doctor</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Hospital Services</Link></li>
              <li><Link to="/health-packages" className="hover:text-primary transition-colors">Health Checkups</Link></li>
            </ul>
          </div>

          {/* Column 3: Medical Specialties */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-100">Medical Specialties</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/departments" className="hover:text-primary transition-colors">Cardiology & Cardiac Surgery</Link></li>
              <li><Link to="/departments" className="hover:text-primary transition-colors">Neurology & Neurosurgery</Link></li>
              <li><Link to="/departments" className="hover:text-primary transition-colors">Orthopedics & Joint Care</Link></li>
              <li><Link to="/departments" className="hover:text-primary transition-colors">Pediatrics & Neonatology</Link></li>
              <li><Link to="/departments" className="hover:text-primary transition-colors">Gynecology & Obstetrics</Link></li>
              <li><Link to="/departments" className="hover:text-primary transition-colors">Gastroenterology</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Portals */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-100">Hospital Newsletter</h4>
            <p className="text-xs text-slate-400">Subscribe for health updates, wellness tips, and medical news.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-800 text-xs px-3 py-2.5 rounded-xl border border-slate-700 text-slate-100 outline-none w-full"
              />
              <button className="bg-primary hover:bg-primary/90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all">
                Join
              </button>
            </div>
            <div className="pt-2 flex gap-3 text-xs">
              <a href="http://localhost:5174" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Doctor Login</a>
              <span className="text-slate-700">•</span>
              <a href="http://localhost:5174" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Admin Panel</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Prescripto Healthcare Systems. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span className="hover:underline cursor-pointer">Terms of Service</span>
            <span className="hover:underline cursor-pointer">Patient Charter</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
