import React from "react";

export const RevenueLineChart = ({ data = [], currency = "$" }) => {
  // Sample data fallback if list is small
  const points = [
    { month: "Jan", val: 420 },
    { month: "Feb", val: 680 },
    { month: "Mar", val: 510 },
    { month: "Apr", val: 940 },
    { month: "May", val: 1200 },
    { month: "Jun", val: 1100 },
    { month: "Jul", val: 1450 },
  ];

  const maxVal = Math.max(...points.map((p) => p.val));
  const svgWidth = 600;
  const svgHeight = 200;
  const padding = 30;

  const pointsString = points
    .map((p, i) => {
      const x = padding + (i / (points.length - 1)) * (svgWidth - padding * 2);
      const y = svgHeight - padding - (p.val / maxVal) * (svgHeight - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const areaPointsString = `${padding},${svgHeight - padding} ${pointsString} ${svgWidth - padding},${svgHeight - padding}`;

  return (
    <div className="w-full bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Revenue Growth Trend</h4>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">
            {currency}1,450.00 <span className="text-xs text-emerald-500 font-bold ml-2">↑ 24.5% vs last month</span>
          </p>
        </div>
        <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">Monthly</span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg className="w-full min-w-[500px]" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Background area fill */}
          <polygon points={areaPointsString} fill="url(#chartGradient)" />

          {/* Curved Line */}
          <polyline
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pointsString}
          />

          {/* Data points */}
          {points.map((p, i) => {
            const x = padding + (i / (points.length - 1)) * (svgWidth - padding * 2);
            const y = svgHeight - padding - (p.val / maxVal) * (svgHeight - padding * 2);
            return (
              <g key={i} className="group cursor-pointer">
                <circle cx={x} cy={y} r="5" className="fill-white dark:fill-darkcard stroke-primary stroke-[3]" />
                <text
                  x={x}
                  y={svgHeight - 8}
                  textAnchor="middle"
                  className="text-[11px] font-semibold fill-slate-400"
                >
                  {p.month}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export const SpecialitiesBarChart = () => {
  const items = [
    { label: "General physician", count: 42, percentage: 85, color: "bg-indigo-500" },
    { label: "Gynecologist", count: 28, percentage: 60, color: "bg-emerald-500" },
    { label: "Dermatologist", count: 19, percentage: 45, color: "bg-amber-500" },
    { label: "Pediatricians", count: 15, percentage: 32, color: "bg-sky-500" },
  ];

  return (
    <div className="w-full bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder/50 p-6 rounded-3xl shadow-sm space-y-4">
      <div>
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Appointment Volume by Specialty</h4>
        <p className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">Specialties Distribution</p>
      </div>

      <div className="space-y-4 pt-2">
        {items.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700 dark:text-slate-200">{item.label}</span>
              <span className="text-slate-400">{item.count} appointments</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-darkbg h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full ${item.color} rounded-full transition-all duration-500`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
