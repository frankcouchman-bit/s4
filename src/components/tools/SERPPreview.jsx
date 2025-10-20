import React from "react";
export default function SERPPreview({ title, url, description }) {
  const t = title || "Your SEO Title – Up to ~60 chars";
  const u = url || "www.example.com/your-slug";
  const d = description || "Meta description up to ~155–160 characters.";
  return (
    <div className="w-full max-w-2xl rounded-xl border p-4 bg-white text-slate-900 shadow-sm">
      <div className="text-[#1a0dab] text-lg leading-snug">{t}</div>
      <div className="text-[#006621] text-sm mt-0.5">{u}</div>
      <div className="text-[#545454] text-sm mt-1.5">{d}</div>
    </div>
  );
}
