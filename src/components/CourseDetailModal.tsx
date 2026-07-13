import React from "react";
import { X, Check, AlertTriangle, Clock, Award, Landmark, GraduationCap, ArrowRight, Bookmark } from "lucide-react";
import { Course } from "../data";
import { AffiliateBooksList } from "./AdBanner";

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  isBookmarked: (id: string, type: string) => boolean;
  toggleBookmark: (id: string, type: string) => void;
  onAddToCompare: (course: Course) => void;
  isInComparison: (id: string) => boolean;
}

export default function CourseDetailModal({
  course,
  onClose,
  isBookmarked,
  toggleBookmark,
  onAddToCompare,
  isInComparison
}: CourseDetailModalProps) {
  if (!course) return null;

  const isFav = isBookmarked(course.id, "course");
  const inComp = isInComparison(course.id);

  return (
    <div id="course-detail-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-800 to-emerald-800 text-white p-6 flex justify-between items-start relative">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-teal-700 text-teal-100 font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                {course.category}
              </span>
              <span className="text-emerald-300 font-mono text-[10px] flex items-center gap-1">
                📅 Last Verified: {course.lastUpdated}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-xl md:text-2xl leading-tight">
              {course.name}
            </h2>
            <p className="text-xs md:text-sm text-teal-50">
              {course.fullName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleBookmark(course.id, "course")}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isFav ? "Remove from bookmarks" : "Add to bookmarks"}
            >
              <Bookmark className={`w-5 h-5 ${isFav ? "fill-white text-white" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-3">
              <Clock className="w-5 h-5 text-teal-600 shrink-0" />
              <div>
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Duration</span>
                <span className="text-slate-800 text-xs font-semibold">{course.duration}</span>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-3">
              <Award className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Difficulty</span>
                <span className="text-slate-800 text-xs font-semibold">{course.difficulty} Level</span>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-3">
              <Landmark className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Govt Fees</span>
                <span className="text-slate-800 text-xs font-semibold">{course.feesGovt}</span>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Private Fees</span>
                <span className="text-slate-800 text-xs font-semibold">{course.feesPrivate}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-sans font-bold text-slate-900 text-sm mb-2">Course Overview</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Eligibility & Entrance Exams */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <h4 className="font-sans font-bold text-slate-800 text-xs mb-2">Academic Eligibility</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {course.eligibility}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <h4 className="font-sans font-bold text-slate-800 text-xs mb-2">Admission Gateway</h4>
              <div className="flex flex-wrap gap-2 mt-1">
                {course.entranceExam.map((exam, idx) => (
                  <span key={idx} className="bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-1 rounded">
                    {exam}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 mt-2">
                * admissions strictly require qualifying the above exams. Check our Exams tab for schedules.
              </p>
            </div>
          </div>

          {/* Pros and Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-emerald-100 bg-emerald-50/10 p-4 rounded-xl">
              <h4 className="font-sans font-bold text-emerald-950 text-xs mb-3 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" /> Key Professional Advantages
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {course.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold shrink-0">•</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-amber-100 bg-amber-50/10 p-4 rounded-xl">
              <h4 className="font-sans font-bold text-amber-950 text-xs mb-3 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Key Considerations & Demands
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {course.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold shrink-0">•</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Career Outlook */}
          <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
            <h3 className="font-sans font-bold text-slate-900 text-xs mb-2.5">Future Career Pathways</h3>
            <div className="flex flex-wrap gap-2">
              {course.careerRoles.map((role, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-800 text-xs font-medium px-3 py-1 rounded-full border border-slate-200">
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Affiliated Prep Resources */}
          <AffiliateBooksList />

        </div>

        {/* Footer actions */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-slate-400 font-mono text-center sm:text-left">
            🔒 Verification Source: Indian Ministry of Education & NMC guidelines.
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onAddToCompare(course)}
              className={`w-full sm:w-auto text-xs font-bold py-2.5 px-4 rounded-xl border flex items-center justify-center gap-1.5 transition-colors ${
                inComp
                  ? "bg-slate-200 border-slate-300 text-slate-600 cursor-not-allowed"
                  : "bg-white border-teal-600 text-teal-700 hover:bg-teal-50"
              }`}
              disabled={inComp}
            >
              {inComp ? "Added to Compare" : "Add to Side-by-Side Compare"}
            </button>
            <button
              onClick={onClose}
              className="w-full sm:w-auto text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white py-2.5 px-4 rounded-xl transition-colors"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
