import React, { useState } from "react";
import { X, ArrowRight, ArrowLeft, RefreshCw, Sparkles, Check, Bookmark } from "lucide-react";
import { Course, COURSES } from "../data";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCourse: (courseId: string) => void;
  isBookmarked: (id: string, type: string) => boolean;
  toggleBookmark: (id: string, type: string) => void;
}

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    weights: { [courseId: string]: number };
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Where does your primary scientific passion lie?",
    options: [
      {
        text: "Directly diagnosing and treating human patients physically",
        weights: { mbbs: 5, bds: 4, bams: 3, bsc_nursing: 2 },
      },
      {
        text: "Healing and caring for animals, wildlife, and veterinary science",
        weights: { bvsc: 5 },
      },
      {
        text: "Rehabilitation, physical therapy, muscle recovery, and sports science",
        weights: { bpt: 5 },
      },
      {
        text: "Chemical formulation, drug research, pharmacies, and pharmacology",
        weights: { bpharm: 5 },
      },
      {
        text: "Laboratory research, molecular biology, genes, and biotechnology",
        weights: { "bsc-biotech": 5 },
      },
      {
        text: "The human mind, cognitive behavior, mental health, and therapy",
        weights: { "bsc-psychology": 5 },
      },
      {
        text: "Clinical support, ward management, and continuous bedside patient care",
        weights: { "bsc-nursing": 5, bpt: 2 },
      },
    ],
  },
  {
    id: 2,
    text: "How much time are you willing to invest in undergraduate study?",
    options: [
      {
        text: "Long-term dedication (4.5 to 5.5 years + training is perfectly fine)",
        weights: { mbbs: 4, bds: 4, bams: 4, bvsc: 4 },
      },
      {
        text: "Accelerated path (3 to 4 years so I can start working or specialized masters early)",
        weights: { bpharm: 4, "bsc-biotech": 4, "bsc-nursing": 4, "bsc-psychology": 4, bpt: 2 },
      },
    ],
  },
  {
    id: 3,
    text: "What is your stance on the NEET-UG competitive national entrance exam?",
    options: [
      {
        text: "Fully focused on NEET; willing to spend dedicated hours solving mock tests",
        weights: { mbbs: 5, bds: 4, bams: 3, bvsc: 4, "bsc-nursing": 2 },
      },
      {
        text: "Prefer non-NEET routes: CUET, state CETs, university direct exams, or high-school merit",
        weights: { bpharm: 5, bpt: 4, "bsc-biotech": 5, "bsc-psychology": 5, "bsc-nursing": 3 },
      },
    ],
  },
  {
    id: 4,
    text: "Which work environment aligns best with your dream daily routine?",
    options: [
      {
        text: "A fast-paced hospital ward or operation theater, working closely under high-pressure scenarios",
        weights: { mbbs: 5, "bsc-nursing": 5, bds: 2 },
      },
      {
        text: "A quiet, clean research laboratory running assays, pipetting, and working with DNA profiles",
        weights: { "bsc-biotech": 5, bpharm: 3 },
      },
      {
        text: "An independent wellness clinic or therapy center counseling people, talking through emotional issues",
        weights: { "bsc-psychology": 5, bams: 2 },
      },
      {
        text: "An animal clinic, farm cooperative, or nature preserve with hands-on livestock/pets recovery",
        weights: { bvsc: 5 },
      },
      {
        text: "A specialized rehabilitation center or fitness facility treating athletic muscle strains",
        weights: { bpt: 5 },
      },
    ],
  },
];

export default function QuizModal({ isOpen, onClose, onSelectCourse, isBookmarked, toggleBookmark }: QuizModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: number]: number }>({});
  const [showResults, setShowResults] = useState(false);

  if (!isOpen) return null;

  const handleSelectOption = (optionIndex: number) => {
    setAnswers({ ...answers, [QUESTIONS[currentStep].id]: optionIndex });
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const calculateRecommendations = (): { course: Course; score: number }[] => {
    // Initialize scores
    const scores: { [courseId: string]: number } = {};
    COURSES.forEach((c) => {
      scores[c.id] = 0;
    });

    // Populate scores from answers
    Object.entries(answers).forEach(([qId, optionValue]) => {
      const optionIndex = optionValue as number;
      const question = QUESTIONS.find((q) => q.id === parseInt(qId));
      if (question) {
        const selectedOption = question.options[optionIndex];
        if (selectedOption && selectedOption.weights) {
          Object.entries(selectedOption.weights).forEach(([courseId, weight]) => {
            if (scores[courseId] !== undefined) {
              scores[courseId] += weight as number;
            }
          });
        }
      }
    });

    // Convert to list and calculate percentage of max possible score
    // Max score varies, so let's sort relatively
    const results = Object.entries(scores)
      .map(([courseId, score]) => {
        const course = COURSES.find((c) => c.id === courseId)!;
        // Normalize score between 10% and 98% for visual feedback
        const maxRaw = 20; // arbitrary max
        const percentage = Math.min(Math.round((score / maxRaw) * 100) + 15, 98);
        return {
          course,
          score: percentage,
        };
      })
      .sort((a, b) => b.score - a.score);

    return results;
  };

  const recommendations = showResults ? calculateRecommendations() : [];
  const topMatch = recommendations[0];

  return (
    <div id="quiz-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white p-6 flex justify-between items-center relative">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-300 animate-pulse" />
            <div>
              <h2 className="font-sans font-bold text-lg md:text-xl">PCB Stream Path Finder Quiz</h2>
              <p className="text-xs text-emerald-100">Find your best career path in under 2 minutes</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/10 hover:bg-black/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quiz Steps */}
        {!showResults ? (
          <div className="p-6 md:p-8 flex-1 overflow-y-auto flex flex-col justify-between">
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-slate-500 font-mono mb-2">
                <span>QUESTION {currentStep + 1} OF {QUESTIONS.length}</span>
                <span>{Math.round(((currentStep) / QUESTIONS.length) * 100)}% COMPLETED</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Card */}
            <div className="my-auto flex-1 flex flex-col justify-center">
              <h3 className="font-sans font-bold text-slate-900 text-lg md:text-xl mb-6">
                {QUESTIONS[currentStep].text}
              </h3>

              <div className="space-y-3">
                {QUESTIONS[currentStep].options.map((option, idx) => {
                  const isSelected = answers[QUESTIONS[currentStep].id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-50/50 text-emerald-950 shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      <span className="font-medium text-sm md:text-base leading-tight">
                        {option.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center border-t border-slate-100 pt-6 mt-8">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg border border-slate-200 transition-colors ${
                  currentStep === 0
                    ? "text-slate-300 cursor-not-allowed border-slate-100"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>

              <button
                onClick={handleNext}
                disabled={answers[QUESTIONS[currentStep].id] === undefined}
                className={`flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-lg transition-all ${
                  answers[QUESTIONS[currentStep].id] === undefined
                    ? "opacity-50 cursor-not-allowed"
                    : "shadow-md hover:shadow-lg"
                }`}
              >
                {currentStep === QUESTIONS.length - 1 ? "Submit Answers" : "Next Question"}{" "}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Results Panel */
          <div className="p-6 md:p-8 flex-1 overflow-y-auto">
            <div className="text-center max-w-md mx-auto mb-8">
              <div className="inline-flex p-3 rounded-full bg-emerald-50 text-emerald-700 mb-3 animate-bounce">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-sans font-extrabold text-slate-900 text-2xl mb-2">
                Your Path Finder Suggestions
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Based on your interest profile, here are the top matching professional PCB paths mapped by our counseling experts.
              </p>
            </div>

            {/* Top Match Highlight */}
            {topMatch && (
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100/80 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-emerald-600 text-white font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full">
                    👑 Primary Match ({topMatch.score}% Match)
                  </span>
                  <button
                    onClick={() => toggleBookmark(topMatch.course.id, "course")}
                    className="p-1 rounded bg-white text-slate-400 hover:text-emerald-700 border border-slate-100 hover:shadow-sm"
                    title="Bookmark this course"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked(topMatch.course.id, "course") ? "fill-emerald-600 text-emerald-600" : ""}`} />
                  </button>
                </div>
                <h4 className="font-sans font-extrabold text-slate-900 text-lg md:text-xl">
                  {topMatch.course.name} ({topMatch.course.fullName})
                </h4>
                <p className="text-xs text-slate-600 mt-2 line-clamp-3">
                  {topMatch.course.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
                  <div className="bg-white/80 p-2.5 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block font-mono text-[10px] uppercase">Duration</span>
                    <span className="text-slate-800 font-semibold">{topMatch.course.duration}</span>
                  </div>
                  <div className="bg-white/80 p-2.5 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block font-mono text-[10px] uppercase">Admission Exam</span>
                    <span className="text-slate-800 font-semibold">{topMatch.course.entranceExam.join(", ")}</span>
                  </div>
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => {
                      onSelectCourse(topMatch.course.id);
                      onClose();
                    }}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-xl text-xs text-center shadow transition-colors"
                  >
                    Explore Eligibility & Careers
                  </button>
                </div>
              </div>
            )}

            {/* Other Matches */}
            <h4 className="font-mono text-xs font-bold text-slate-400 tracking-wider uppercase mb-3">
              Alternative Matches
            </h4>
            <div className="space-y-3 mb-6">
              {recommendations.slice(1, 3).map((rec, index) => (
                <div key={index} className="bg-white border border-slate-100 hover:border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow transition-shadow">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-900">{rec.course.name}</span>
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-bold">
                        {rec.score}% Match
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 block max-w-sm truncate">
                      {rec.course.fullName}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      onSelectCourse(rec.course.id);
                      onClose();
                    }}
                    className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-3.5 py-1.5 rounded-lg transition-colors"
                  >
                    Details
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-slate-400 font-mono text-center sm:text-left">
                💡 Retake this quiz anytime if your preference shifts.
              </span>
              <button
                onClick={resetQuiz}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-5 py-2.5 rounded-xl transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
