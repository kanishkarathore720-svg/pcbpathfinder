import React from "react";
import { X, MapPin, Calendar, Star, Phone, Globe, Shield, Landmark, BookOpen, Bookmark } from "lucide-react";
import { College } from "../data";

interface CollegeDetailModalProps {
  college: College | null;
  onClose: () => void;
  isBookmarked: (id: string, type: string) => boolean;
  toggleBookmark: (id: string, type: string) => void;
}

export default function CollegeDetailModal({ college, onClose, isBookmarked, toggleBookmark }: CollegeDetailModalProps) {
  if (!college) return null;

  const isFav = isBookmarked(college.id, "college");

  return (
    <div id="college-detail-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
        {/* Banner Image */}
        <div className="relative h-48 md:h-56 bg-slate-100 shrink-0">
          <img
            src={college.imageUrl}
            alt={college.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* Floating Actions */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={() => toggleBookmark(college.id, "college")}
              className="p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 text-white transition-colors"
              title={isFav ? "Remove from bookmarks" : "Add to bookmarks"}
            >
              <Bookmark className={`w-4 h-4 ${isFav ? "fill-emerald-400 text-emerald-400" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Title Context */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className={`font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                college.type === "Government"
                  ? "bg-emerald-600 text-white"
                  : "bg-indigo-600 text-white"
              }`}>
                {college.type} Institute
              </span>
              {college.isSponsored && (
                <span className="bg-amber-500 text-slate-950 font-mono text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded flex items-center gap-1 animate-pulse">
                  ⭐ Sponsored Listing
                </span>
              )}
              <span className="text-slate-300 font-mono text-[9px]">
                Est. {college.established}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-lg md:text-xl leading-snug drop-shadow-sm">
              {college.name}
            </h2>
            <div className="flex items-center gap-1 text-slate-200 text-xs mt-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{college.location}</span>
            </div>
          </div>
        </div>

        {/* Sponsored Pitch */}
        {college.isSponsored && college.sponsoredTagline && (
          <div className="bg-amber-50 border-y border-amber-100 px-5 py-3 text-xs text-amber-900 flex items-start gap-2 shrink-0">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider text-[9px] text-amber-800 font-mono block">Featured Admissions Highlight</span>
              <p className="font-medium mt-0.5">{college.sponsoredTagline}</p>
            </div>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
              <span className="text-slate-400 block font-mono text-[9px] uppercase">Annual Fee Structure</span>
              <span className="text-slate-800 text-xs font-bold block mt-1">{college.annualFees}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">*Excludes clinical materials & refundable deposit.</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-slate-400 block font-mono text-[9px] uppercase">User Rating & Standing</span>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                  <span className="text-slate-800 font-extrabold text-sm">{college.rating}</span>
                  <span className="text-xs text-slate-500">/ 5.0 (Verified)</span>
                </div>
              </div>
              <span className="text-[10px] text-emerald-600 font-medium">Last updated: {college.lastUpdated}</span>
            </div>
          </div>

          {/* Courses Offered */}
          <div>
            <h3 className="font-sans font-bold text-slate-900 text-xs mb-2.5 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" /> Academic Programs Offered
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {college.coursesOffered.map((course, idx) => (
                <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-lg">
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="border border-slate-100 p-4 rounded-xl space-y-2.5">
            <h3 className="font-sans font-bold text-slate-800 text-xs">Direct Admission Helpdesk</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{college.contactNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-400 shrink-0" />
                <a
                  href={college.website}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="text-teal-600 hover:underline font-medium truncate"
                >
                  Visit Official Portal
                </a>
              </div>
            </div>
          </div>

          {/* Advisory warning */}
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-start gap-2.5 text-xs text-slate-500">
            <Shield className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Admissions Advisory:</strong> All allocations inside MBBS/BDS/BAMS are strictly routed via the Central Medical Counselling Committees based on corresponding NEET performance registers. We recommend avoiding unregistered third-party consultancies.
            </p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] text-slate-400 font-mono">
            🛡️ Certified Factual Registry
          </span>
          <button
            onClick={onClose}
            className="text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white py-2 px-5 rounded-xl transition-colors"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
