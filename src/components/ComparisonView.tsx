import React from "react";
import { X, Check, Trash2, ArrowRight, Sparkles } from "lucide-react";
import { Course } from "../data";

interface ComparisonViewProps {
  comparedCourses: Course[];
  onRemove: (courseId: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export default function ComparisonView({
  comparedCourses,
  onRemove,
  onClearAll,
  onClose
}: ComparisonViewProps) {
  return (
    <div id="comparison-view" className="bg-white border border-slate-200 rounded-3xl shadow-xl p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-sans font-extrabold text-slate-900 text-xl md:text-2xl flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" /> Side-by-Side Path Comparison
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Analyze key differences in duration, entrance exams, and financial dynamics to make an informed choice.
          </p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {comparedCourses.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors w-full sm:w-auto justify-center"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear Comparison
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 rounded-lg transition-colors"
          >
            Hide Comparison
          </button>
        </div>
      </div>

      {comparedCourses.length === 0 ? (
        <div className="text-center py-12 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-slate-400 mb-3 border border-slate-100">
            ⚖️
          </div>
          <h3 className="font-sans font-bold text-slate-800 text-sm">No courses selected for comparison</h3>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Browse our Courses page and click "Add to side-by-side compare" on any course card to build your analysis matrix.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-4 pr-4 font-mono text-xs font-extrabold text-slate-400 uppercase w-1/4">Key Parameters</th>
                {comparedCourses.map((course) => (
                  <th key={course.id} className="py-4 px-4 font-sans font-extrabold text-slate-950 text-base relative w-1/4">
                    <div className="flex items-center justify-between">
                      <span>{course.name}</span>
                      <button
                        onClick={() => onRemove(course.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 hover:bg-rose-50 rounded transition-colors"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-400 block font-normal mt-0.5 max-w-[180px] truncate">
                      {course.fullName}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
              {/* Category */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Branch Category</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 font-medium">
                    <span className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                      {course.category}
                    </span>
                  </td>
                ))}
              </tr>
              {/* Duration */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Total Duration</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 font-medium text-slate-900">
                    {course.duration}
                  </td>
                ))}
              </tr>
              {/* Entrance Exams */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Entrance Gateways</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {course.entranceExam.map((exam, idx) => (
                        <span key={idx} className="bg-indigo-50 text-indigo-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                          {exam}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              {/* Government Fees */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Govt Colleges Fees</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 text-emerald-700 font-bold">
                    {course.feesGovt}
                  </td>
                ))}
              </tr>
              {/* Private Fees */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Private Colleges Fees</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 text-rose-700 font-bold">
                    {course.feesPrivate}
                  </td>
                ))}
              </tr>
              {/* Difficulty */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Academic Difficulty</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4">
                    <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                      course.difficulty === "High"
                        ? "bg-rose-50 text-rose-800"
                        : "bg-amber-50 text-amber-800"
                    }`}>
                      {course.difficulty}
                    </span>
                  </td>
                ))}
              </tr>
              {/* Academic Eligibility */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Academic Criteria</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 leading-normal max-w-[200px]">
                    {course.eligibility}
                  </td>
                ))}
              </tr>
              {/* Top Roles */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Primary Careers</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 leading-normal max-w-[200px]">
                    <div className="flex flex-wrap gap-1">
                      {course.careerRoles.slice(0, 3).map((role, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px] block">
                          {role}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              {/* Pros */}
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-800 bg-slate-50/50 pl-2">Key Advantages</td>
                {comparedCourses.map((course) => (
                  <td key={course.id} className="py-3 px-4 leading-normal max-w-[200px] text-slate-600">
                    <ul className="space-y-1 text-[11px] list-disc list-inside">
                      {course.pros.slice(0, 2).map((pro, idx) => (
                        <li key={idx} className="truncate">{pro}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
