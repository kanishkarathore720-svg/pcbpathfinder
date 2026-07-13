import React, { useState, useEffect } from "react";
import {
  BookOpen,
  GraduationCap,
  Award,
  Search,
  Scale,
  Sparkles,
  Bookmark,
  ChevronRight,
  ArrowRight,
  MapPin,
  Clock,
  Briefcase,
  Star,
  FileText,
  Mail,
  Info,
  SlidersHorizontal,
  CheckCircle,
  HelpCircle,
  Phone,
  Globe,
  Trash2,
  ListRestart,
  Heart,
  Share2,
  Calendar,
  Layers,
  ArrowLeft,
  X
} from "lucide-react";
import {
  COURSES,
  COLLEGES,
  EXAMS,
  CAREER_PATHS,
  SCHOLARSHIPS,
  BLOG_POSTS,
  Course,
  College,
  Exam,
  CareerPath,
  Scholarship,
  BlogPost
} from "./data";
import { TopBannerAd, SidebarAd } from "./components/AdBanner";
import QuizModal from "./components/QuizModal";
import CourseDetailModal from "./components/CourseDetailModal";
import CollegeDetailModal from "./components/CollegeDetailModal";
import ComparisonView from "./components/ComparisonView";

export default function App() {
  // Navigation & Page State
  const [currentPage, setCurrentPage] = useState<string>("home");
  
  // Modals & Overlay States
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedCollegeId, setSelectedCollegeId] = useState<string | null>(null);
  const [activeBlogPostId, setActiveBlogPostId] = useState<string | null>(null);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState<boolean>(false);
  
  // Comparison State
  const [comparedCourseIds, setComparedCourseIds] = useState<string[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);

  // Bookmarks state (Synced from LocalStorage)
  const [bookmarks, setBookmarks] = useState<{
    courses: string[];
    colleges: string[];
    scholarships: string[];
  }>(() => {
    const saved = localStorage.getItem("pcb_pathfinder_bookmarks");
    return saved
      ? JSON.parse(saved)
      : { courses: [], colleges: [], scholarships: [] };
  });

  useEffect(() => {
    localStorage.setItem("pcb_pathfinder_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Global search & filters
  const [homeSearchQuery, setHomeSearchQuery] = useState<string>("");
  const [coursesSearch, setCoursesSearch] = useState<string>("");
  const [coursesFilter, setCoursesFilter] = useState<string>("All");
  const [collegesSearch, setCollegesSearch] = useState<string>("");
  const [collegesFilter, setCollegesFilter] = useState<string>("All");
  const [scholarshipsFilter, setScholarshipsFilter] = useState<boolean>(false); // Closing soon filter
  const [blogSearch, setBlogSearch] = useState<string>("");
  const [blogFilter, setBlogFilter] = useState<string>("All");

  // Interaction forms
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);
  
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Bookmark actions
  const isBookmarked = (id: string, type: string): boolean => {
    if (type === "course") return bookmarks.courses.includes(id);
    if (type === "college") return bookmarks.colleges.includes(id);
    if (type === "scholarship") return bookmarks.scholarships.includes(id);
    return false;
  };

  const toggleBookmark = (id: string, type: string) => {
    setBookmarks((prev) => {
      const updated = { ...prev };
      if (type === "course") {
        updated.courses = updated.courses.includes(id)
          ? updated.courses.filter((x) => x !== id)
          : [...updated.courses, id];
      } else if (type === "college") {
        updated.colleges = updated.colleges.includes(id)
          ? updated.colleges.filter((x) => x !== id)
          : [...updated.colleges, id];
      } else if (type === "scholarship") {
        updated.scholarships = updated.scholarships.includes(id)
          ? updated.scholarships.filter((x) => x !== id)
          : [...updated.scholarships, id];
      }
      return updated;
    });
  };

  // Compare actions
  const addToCompare = (course: Course) => {
    if (comparedCourseIds.includes(course.id)) return;
    if (comparedCourseIds.length >= 3) {
      alert("You can compare a maximum of 3 courses side-by-side.");
      return;
    }
    setComparedCourseIds([...comparedCourseIds, course.id]);
    setIsComparisonOpen(true);
  };

  const removeFromCompare = (courseId: string) => {
    setComparedCourseIds(comparedCourseIds.filter((id) => id !== courseId));
  };

  const clearComparison = () => {
    setComparedCourseIds([]);
    setIsComparisonOpen(false);
  };

  // Helper search routing from home
  const handleHomeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeSearchQuery.trim()) return;
    
    // Check if query matches a course better, or college
    const query = homeSearchQuery.toLowerCase();
    const courseMatch = COURSES.some(
      (c) => c.name.toLowerCase().includes(query) || c.fullName.toLowerCase().includes(query)
    );
    
    if (courseMatch) {
      setCoursesSearch(homeSearchQuery);
      setCurrentPage("courses");
    } else {
      setCollegesSearch(homeSearchQuery);
      setCurrentPage("colleges");
    }
  };

  // Newsletter Submit
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterEmail("");
      setNewsletterSuccess(false);
    }, 4000);
  };

  // Contact Submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setContactSuccess(true);
    setTimeout(() => {
      setContactForm({ name: "", email: "", subject: "", message: "" });
      setContactSuccess(false);
    }, 5000);
  };

  // Safe retrieve items
  const activeCourse = COURSES.find((c) => c.id === selectedCourseId) || null;
  const activeCollege = COLLEGES.find((c) => c.id === selectedCollegeId) || null;
  const comparedCoursesData = COURSES.filter((c) => comparedCourseIds.includes(c.id));

  // Breadcrumbs/Helper Navigation Links
  const navLinks = [
    { id: "home", label: "Home" },
    { id: "courses", label: "Courses" },
    { id: "colleges", label: "Colleges" },
    { id: "exams", label: "Entrance Exams" },
    { id: "careers", label: "Careers Outlook" },
    { id: "scholarships", label: "Scholarships" },
    { id: "blog", label: "Insights & Guides" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Support" }
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans antialiased text-slate-800">
      
      {/* Monetization Top Banner Ad */}
      <TopBannerAd />

      {/* Editorial Disclaimer & Metadata Header */}
      <div className="bg-slate-900 text-slate-400 text-[11px] py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Factual Verification Protocol: <strong>100% Non-Biased</strong>. Sourced directly from NMC, DCI, VCI & Ministry of Education guides.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Last Updated: <strong className="text-white">July 11, 2026</strong></span>
            <span className="hidden md:inline">|</span>
            <button 
              onClick={() => setCurrentPage("about")}
              className="hover:text-white transition-colors"
            >
              Factual vs Opinion Policy
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            onClick={() => {
              setCurrentPage("home");
              setActiveBlogPostId(null);
            }}
            className="flex items-center gap-2 text-left group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-extrabold shadow-md shadow-teal-600/10 group-hover:bg-teal-700 transition-colors shrink-0">
              <BookOpen className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-sm sm:text-base md:text-lg text-slate-900 block leading-none whitespace-nowrap">
                PCB Path Finder
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 tracking-wider font-bold block whitespace-nowrap mt-1">
                SCIENCE PATHWAYS HUB
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentPage(link.id);
                  setActiveBlogPostId(null);
                }}
                className={`px-3 py-2 rounded-lg transition-all text-xs xl:text-sm ${
                  currentPage === link.id
                    ? "bg-teal-50 text-teal-800 font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* Favorites Drawer Toggle */}
            <button
              onClick={() => setIsBookmarksOpen(!isBookmarksOpen)}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 relative text-slate-600 hover:text-teal-700 transition-colors"
              title="Saved Bookmarks"
            >
              <Bookmark className="w-4.5 h-4.5" />
              {(bookmarks.courses.length + bookmarks.colleges.length + bookmarks.scholarships.length) > 0 && (
                <span className="absolute -top-1 -right-1 bg-teal-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {bookmarks.courses.length + bookmarks.colleges.length + bookmarks.scholarships.length}
                </span>
              )}
            </button>

            {/* Quick Quiz CTA */}
            <button
              onClick={() => setIsQuizOpen(true)}
              className="hidden sm:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-lg transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-200 animate-pulse" />
              Path Quiz
            </button>

            {/* Mobile Nav Trigger Button */}
            <div className="lg:hidden">
              <select
                value={currentPage}
                onChange={(e) => {
                  setCurrentPage(e.target.value);
                  setActiveBlogPostId(null);
                }}
                className="bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold px-2 py-1.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-600"
              >
                {navLinks.map((link) => (
                  <option key={link.id} value={link.id}>
                    {link.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Embedded Side-By-Side Floating Bar Notification */}
      {comparedCourseIds.length > 0 && !isComparisonOpen && (
        <div className="fixed bottom-4 left-4 z-40 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-800 flex items-center gap-4 animate-bounce max-w-sm">
          <div>
            <span className="text-xs font-bold block">⚖️ {comparedCourseIds.length} course(s) ready to compare</span>
            <span className="text-[10px] text-slate-400">MBBS, BDS, and other pathways.</span>
          </div>
          <button
            onClick={() => setIsComparisonOpen(true)}
            className="bg-teal-600 hover:bg-teal-700 text-xs font-bold py-1.5 px-3 rounded-lg transition-colors"
          >
            Open Grid
          </button>
        </div>
      )}

      {/* Main Content Render */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 space-y-8">
        
        {/* Dynamic Comparison Panel Overlay Section */}
        {isComparisonOpen && (
          <div className="animate-in fade-in slide-in-from-top duration-300">
            <ComparisonView
              comparedCourses={comparedCoursesData}
              onRemove={removeFromCompare}
              onClearAll={clearComparison}
              onClose={() => setIsComparisonOpen(false)}
            />
          </div>
        )}

        {/* PAGE 1: HOME */}
        {currentPage === "home" && (
          <div className="space-y-12">
            
            {/* HERO BANNER SECTION */}
            <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 rounded-3xl p-6 md:p-12 text-white relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="max-w-2xl relative space-y-6">
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5 text-emerald-300" /> Authorized PCB Counseling Portal 2026
                </span>
                
                <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none text-white">
                  Map Your Biology Future <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Beyond Just MBBS</span>
                </h1>
                
                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                  Discover over 40+ professional courses in medical, allied health, research, and veterinary fields. Filter colleges, compare eligibility requirements, track exams, and secure your career path.
                </p>

                {/* Main Search Input */}
                <form onSubmit={handleHomeSearchSubmit} className="flex flex-col sm:flex-row gap-2 max-w-lg">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search courses (e.g. BPT) or colleges..."
                      value={homeSearchQuery}
                      onChange={(e) => setHomeSearchQuery(e.target.value)}
                      className="w-full bg-white text-slate-900 placeholder-slate-400 text-xs rounded-xl pl-10 pr-4 py-3 border-none focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md"
                  >
                    Find Course
                  </button>
                </form>

                {/* Quick actions row */}
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                  <span>Popular queries:</span>
                  <button onClick={() => { setCoursesSearch("MBBS"); setCurrentPage("courses"); }} className="underline hover:text-white">MBBS vs BDS</button>
                  <span>•</span>
                  <button onClick={() => { setCoursesSearch("Biotechnology"); setCurrentPage("courses"); }} className="underline hover:text-white">Biotech Eligibility</button>
                  <span>•</span>
                  <button onClick={() => { setCollegesSearch("AIIMS"); setCurrentPage("colleges"); }} className="underline hover:text-white">AIIMS Fee Matrix</button>
                </div>
              </div>
            </section>

            {/* INTERACTIVE BENTO PREVIEW: FEATURED COMPARISONS */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
                <div>
                  <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-900">
                    Compare Stream Pathways Side-By-Side
                  </h2>
                  <p className="text-xs text-slate-500">
                    Evaluate fees, course duration, and difficulty before lock-in.
                  </p>
                </div>
                <button
                  onClick={() => {
                    // Prepopulate comparison
                    setComparedCourseIds(["mbbs", "bds", "bpt"]);
                    setIsComparisonOpen(true);
                  }}
                  className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 group"
                >
                  Quick Compare: MBBS vs BDS vs BPT <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COURSES.slice(0, 3).map((course) => (
                  <div key={course.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="bg-slate-50 border border-slate-100 text-[10px] font-mono font-bold text-slate-500 uppercase px-1.5 py-0.5 rounded">
                          {course.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">Last verified: {course.lastUpdated}</span>
                      </div>
                      <h3 className="font-sans font-bold text-slate-900 text-base">{course.name}</h3>
                      <span className="text-xs text-slate-500 line-clamp-1">{course.fullName}</span>
                      
                      <div className="mt-4 space-y-2 text-xs text-slate-600">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Duration:</span>
                          <span className="font-medium text-slate-800">{course.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Primary Exam:</span>
                          <span className="font-medium text-indigo-700">{course.entranceExam[0]}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Govt Tuition:</span>
                          <span className="font-semibold text-emerald-700">{course.feesGovt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                      <button
                        onClick={() => setSelectedCourseId(course.id)}
                        className="flex-1 text-center bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs transition-colors"
                      >
                        Eligibility Details
                      </button>
                      <button
                        onClick={() => addToCompare(course)}
                        className="p-2 rounded-xl border border-slate-200 hover:border-teal-300 hover:bg-teal-50 text-slate-600 hover:text-teal-700 transition-colors"
                        title="Add to side-by-side comparison"
                      >
                        <Scale className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* CALL TO ACTION ADVERTISEMENT SEGMENT */}
            <section className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
              <div className="space-y-2 max-w-xl text-center md:text-left">
                <h3 className="font-display font-extrabold text-lg md:text-xl">
                  Not sure which Biology path matches your personality?
                </h3>
                <p className="text-xs text-emerald-50 leading-relaxed">
                  Our advanced path mapping system analyzes your clinical appetite, academic commitment, competitive stamina, and budget limits to recommend the perfect medical/non-medical programs.
                </p>
              </div>
              <button
                onClick={() => setIsQuizOpen(true)}
                className="w-full md:w-auto bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs py-3 px-6 rounded-xl shadow-lg transition-all shrink-0 flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" /> Take Path suggestion Quiz
              </button>
            </section>

            {/* POPULAR CAREER OUTLOOKS GRID */}
            <section className="space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-900">
                  High-Growth PCB Career Outlooks (Verified 2026 Index)
                </h2>
                <p className="text-xs text-slate-500">
                  Analyze average compensation slabs and estimated compound growth indices.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {CAREER_PATHS.map((career) => (
                  <div key={career.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono text-slate-400 block uppercase">Sector Outlook</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono ${
                          career.growthRate === "High"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-indigo-100 text-indigo-800"
                        }`}>
                          {career.growthRate} Growth
                        </span>
                      </div>
                      <h3 className="font-sans font-bold text-slate-900 text-sm leading-tight">
                        {career.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-2 line-clamp-3">
                        {career.jobRoleDescription}
                      </p>

                      <div className="mt-4 space-y-2 pt-3 border-t border-slate-50 text-[11px] text-slate-600">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Avg Compensation:</span>
                          <span className="font-bold text-slate-800">{career.averageSalary}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Academics Req:</span>
                          <span className="font-medium text-slate-700 truncate max-w-[120px]">{career.educationRequired}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setCurrentPage("careers")}
                      className="mt-4 w-full bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[11px] py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      View Career Index <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* ADVERTISEMENT & SPONSORED INSTITUTES PANEL */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Sponsored Listings */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-sans font-extrabold text-slate-900 text-sm uppercase tracking-wider font-mono">
                    Premium Sponsored Institution Showcases
                  </h3>
                  <span className="text-[9px] text-slate-400 font-mono">Partially Funded Partner Links</span>
                </div>

                <div className="space-y-4">
                  {COLLEGES.filter((col) => col.isSponsored).map((col) => (
                    <div key={col.id} className="bg-gradient-to-r from-amber-50/40 to-slate-50 border border-amber-200/60 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                      <div className="flex gap-3 items-start">
                        <img
                          src={col.imageUrl}
                          alt={col.name}
                          className="w-16 h-16 rounded-xl object-cover border border-slate-100 shrink-0"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">
                              SPONSORED
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">{col.location}</span>
                          </div>
                          <h4 className="font-sans font-bold text-slate-900 text-sm mt-1">{col.name}</h4>
                          <p className="text-xs text-amber-900 font-medium leading-tight mt-0.5 italic">
                            "{col.sponsoredTagline}"
                          </p>
                        </div>
                      </div>

                      <div className="flex md:flex-col gap-2 w-full md:w-auto text-right">
                        <button
                          onClick={() => setSelectedCollegeId(col.id)}
                          className="flex-1 md:flex-none text-center bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs py-1.5 px-4 rounded-lg shadow-sm transition-colors"
                        >
                          Prospectus Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Display Ad */}
              <SidebarAd />
            </section>

            {/* SCHOLARSHIPS CLOSING SOON SECTION */}
            <section className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-900">
                    Scholarships Closing Soon (August 2026 Deadlines)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Submit applications immediately to secure up to 100% tuition coverage assistance.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentPage("scholarships")}
                  className="text-xs font-bold text-teal-700 hover:text-teal-800"
                >
                  All Scholarships
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SCHOLARSHIPS.filter((s) => s.isClosingSoon).map((sch) => (
                  <div key={sch.id} className="bg-white border-l-4 border-l-rose-500 border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="bg-rose-50 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                          🚨 DEADLINE CLOSING SOON
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">Verified July 2026</span>
                      </div>
                      <h3 className="font-sans font-bold text-slate-900 text-sm leading-snug">
                        {sch.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Offered by: {sch.provider}
                      </p>

                      <div className="mt-4 p-3 bg-rose-50/50 rounded-xl space-y-1.5 text-xs">
                        <div className="flex justify-between text-slate-700">
                          <span>Amount:</span>
                          <span className="font-bold text-slate-900">{sch.amount}</span>
                        </div>
                        <div className="flex justify-between text-slate-700">
                          <span>Deadline Date:</span>
                          <span className="font-bold text-rose-700">{sch.closingDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <a
                        href={sch.applyLink}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex-1 text-center bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 rounded-xl text-xs transition-colors"
                      >
                        Apply Direct
                      </a>
                      <button
                        onClick={() => toggleBookmark(sch.id, "scholarship")}
                        className="p-2 rounded-xl border border-slate-200 hover:border-teal-300 hover:bg-teal-50 text-slate-500 hover:text-teal-700"
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked(sch.id, "scholarship") ? "fill-teal-600 text-teal-600" : ""}`} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* LATEST INSIGHTS & EXPERT ARTICLES */}
            <section className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-900">
                    Latest Editorial Insights & Prep Guides
                  </h2>
                  <p className="text-xs text-slate-500">
                    Verified guidance written by medical educators and certified counselors.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentPage("blog")}
                  className="text-xs font-bold text-teal-700 hover:text-teal-800"
                >
                  Browse Academic Blog
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BLOG_POSTS.map((post) => (
                  <div key={post.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="h-44 relative bg-slate-100">
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-3 left-3 bg-teal-900/90 text-white font-mono text-[9px] uppercase px-2 py-0.5 rounded font-bold">
                          {post.category}
                        </span>
                      </div>
                      
                      <div className="p-5 space-y-2">
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {post.publishDate} • {post.readTime}
                        </span>
                        <h3 className="font-sans font-bold text-slate-900 text-base leading-snug line-clamp-2 hover:text-teal-700 transition-colors">
                          <button onClick={() => { setActiveBlogPostId(post.id); setCurrentPage("blog"); }} className="text-left">
                            {post.title}
                          </button>
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => {
                          setActiveBlogPostId(post.id);
                          setCurrentPage("blog");
                        }}
                        className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 group"
                      >
                        Read Full Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* NEWSLETTER SIGNUP CONTAINER */}
            <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="max-w-xl space-y-4">
                <div className="inline-flex p-2 rounded-xl bg-teal-500/20 text-teal-400">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl">
                  Subscribe to Monthly Counseling Digest
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Never miss an application closing deadline or exam notification cycle. We publish curated circular directories containing verified data directly from official national boards. No promotional spam.
                </p>

                {newsletterSuccess ? (
                  <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 p-4 rounded-xl text-xs flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Subscription successful! Check your mailbox for the welcome circular.
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md pt-2">
                    <input
                      type="email"
                      required
                      placeholder="Enter parent or student email..."
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="bg-slate-800 border border-slate-700 text-xs rounded-xl px-4 py-2.5 flex-1 focus:outline-none focus:border-teal-500 text-white"
                    />
                    <button
                      type="submit"
                      className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2.5 px-6 rounded-xl transition-colors"
                    >
                      Subscribe Digest
                    </button>
                  </form>
                )}
              </div>
            </section>

          </div>
        )}

        {/* PAGE 2: COURSES */}
        {currentPage === "courses" && (
          <div className="space-y-6">
            
            {/* Header Title */}
            <div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                Professional Higher Education Streams Directory
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Explore comprehensive curriculum scopes, government vs private fees, and direct career placement probabilities.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
              <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
                {["All", "Medical", "Allied Health", "Research/Biotech", "Alternative Medicine"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCoursesFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      coursesFilter === cat
                        ? "bg-teal-600 text-white"
                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full md:max-w-xs shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by course name..."
                  value={coursesSearch}
                  onChange={(e) => setCoursesSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:bg-white"
                />
              </div>
            </div>

            {/* Dynamic Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COURSES.filter((course) => {
                const matchesCat = coursesFilter === "All" || course.category === coursesFilter;
                const matchesSearch =
                  course.name.toLowerCase().includes(coursesSearch.toLowerCase()) ||
                  course.fullName.toLowerCase().includes(coursesSearch.toLowerCase());
                return matchesCat && matchesSearch;
              }).map((course) => {
                const isFav = isBookmarked(course.id, "course");
                const inComp = comparedCourseIds.includes(course.id);
                return (
                  <div key={course.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="bg-slate-50 border border-slate-100 text-[10px] font-mono font-bold text-slate-500 uppercase px-1.5 py-0.5 rounded">
                          {course.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => toggleBookmark(course.id, "course")}
                            className="text-slate-400 hover:text-teal-700 transition-colors"
                            title="Bookmark"
                          >
                            <Bookmark className={`w-4 h-4 ${isFav ? "fill-teal-600 text-teal-600" : ""}`} />
                          </button>
                        </div>
                      </div>

                      <h3 className="font-sans font-bold text-slate-900 text-base">
                        {course.name}
                      </h3>
                      <span className="text-xs text-slate-400 block font-mono leading-tight">{course.fullName}</span>
                      
                      <p className="text-xs text-slate-500 line-clamp-2 mt-3 leading-relaxed">
                        {course.description}
                      </p>

                      <div className="mt-4 p-3.5 bg-slate-50 border border-slate-100/60 rounded-xl space-y-2 text-xs text-slate-600">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Undergrad Duration:</span>
                          <span className="font-semibold text-slate-800">{course.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Required Exam:</span>
                          <span className="font-bold text-indigo-700">{course.entranceExam.join(", ")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Estimated Tuition:</span>
                          <span className="font-bold text-emerald-700 truncate max-w-[120px]">{course.feesGovt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                      <button
                        onClick={() => setSelectedCourseId(course.id)}
                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-xs text-center shadow-md shadow-teal-600/5 transition-colors"
                      >
                        Eligibility & Fees
                      </button>
                      <button
                        onClick={() => addToCompare(course)}
                        className={`p-2.5 rounded-xl border flex items-center justify-center transition-colors ${
                          inComp
                            ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                            : "border-slate-200 text-slate-600 hover:border-teal-300 hover:bg-teal-50"
                        }`}
                        title="Add to side-by-side comparison"
                        disabled={inComp}
                      >
                        <Scale className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PAGE 3: COLLEGES */}
        {currentPage === "colleges" && (
          <div className="space-y-6">
            
            {/* Header Title */}
            <div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                Medical & Paramedical College registries
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Browse verified state universities, government medical institutions, and high-quality private programs. Sponsored items are featured.
              </p>
            </div>

            {/* Filter Panel */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
              <div className="flex gap-2 w-full md:w-auto">
                {["All", "Government", "Private", "Deemed"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setCollegesFilter(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      collegesFilter === type
                        ? "bg-teal-600 text-white"
                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full md:max-w-xs shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name or city..."
                  value={collegesSearch}
                  onChange={(e) => setCollegesSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:bg-white"
                />
              </div>
            </div>

            {/* Dynamic Colleges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COLLEGES.filter((col) => {
                const matchesType = collegesFilter === "All" || col.type === collegesFilter;
                const matchesSearch =
                  col.name.toLowerCase().includes(collegesSearch.toLowerCase()) ||
                  col.location.toLowerCase().includes(collegesSearch.toLowerCase());
                return matchesType && matchesSearch;
              }).map((col) => {
                const isFav = isBookmarked(col.id, "college");
                return (
                  <div
                    key={col.id}
                    className={`bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between ${
                      col.isSponsored
                        ? "border-amber-200/80 ring-2 ring-amber-500/5"
                        : "border-slate-100"
                    }`}
                  >
                    <div>
                      {/* Photo card top */}
                      <div className="h-44 bg-slate-100 relative">
                        <img
                          src={col.imageUrl}
                          alt={col.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow ${
                            col.type === "Government"
                              ? "bg-emerald-600 text-white"
                              : "bg-indigo-600 text-white"
                          }`}>
                            {col.type}
                          </span>
                          {col.isSponsored && (
                            <span className="bg-amber-500 text-slate-900 font-mono text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded shadow flex items-center gap-1">
                              SPONSORED
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => toggleBookmark(col.id, "college")}
                          className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 backdrop-blur-md text-white hover:text-emerald-400 transition-colors"
                          title="Save college"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isFav ? "fill-emerald-400 text-emerald-400" : ""}`} />
                        </button>
                      </div>

                      {/* Info Panel */}
                      <div className="p-5 space-y-3">
                        <div>
                          <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" /> {col.location}
                          </span>
                          <h3 className="font-sans font-bold text-slate-900 text-sm md:text-base leading-tight mt-1 line-clamp-1">
                            {col.name}
                          </h3>
                        </div>

                        {col.isSponsored && col.sponsoredTagline && (
                          <p className="text-[11px] text-amber-900 font-medium bg-amber-50 border border-amber-100 rounded-lg p-2 leading-relaxed">
                            {col.sponsoredTagline}
                          </p>
                        )}

                        <div className="grid grid-cols-2 gap-2 text-xs border-t border-slate-50 pt-3">
                          <div>
                            <span className="text-slate-400 block font-mono text-[9px] uppercase">Annual Fee</span>
                            <span className="text-slate-800 font-bold block truncate max-w-[120px]">{col.annualFees}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block font-mono text-[9px] uppercase">Rating</span>
                            <div className="flex items-center gap-1 text-slate-800 font-bold">
                              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                              <span>{col.rating}</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-50">
                          <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Eligible streams here</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {col.coursesOffered.map((crs, idx) => (
                              <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-600 text-[9px] px-1.5 py-0.2 rounded">
                                {crs}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex gap-2">
                      <button
                        onClick={() => setSelectedCollegeId(col.id)}
                        className="flex-1 text-center bg-slate-900 hover:bg-slate-950 text-white font-bold py-2 rounded-xl text-xs transition-colors"
                      >
                        Prospectus details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PAGE 4: EXAMS */}
        {currentPage === "exams" && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                National Entrance Examinations Register 2026
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Track academic calendars, exam modes, structural patterns, and verified registration links directly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EXAMS.map((exam) => (
                <div key={exam.id} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="bg-indigo-50 border border-indigo-100 text-indigo-800 text-[10px] font-bold px-2 py-0.5 rounded font-mono uppercase">
                        {exam.conductingBody}
                      </span>
                      <h3 className="font-sans font-bold text-slate-900 text-lg mt-1.5">{exam.name}</h3>
                      <p className="text-xs text-slate-400">{exam.fullName}</p>
                    </div>
                    <span className="text-slate-300 text-2xl">📝</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-mono text-[9px] uppercase">Exam Schedule</span>
                      <span className="text-slate-800 font-bold block mt-0.5">{exam.examDate}</span>
                    </div>
                    <div className="bg-rose-50/50 p-2.5 rounded-xl border border-rose-100/40">
                      <span className="text-rose-500 block font-mono text-[9px] uppercase font-bold">Deadline Close</span>
                      <span className="text-rose-900 font-bold block mt-0.5">{exam.applicationDeadline}</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-mono text-[9px] uppercase">Test Format</span>
                      <span className="text-slate-800 font-semibold block mt-0.5">{exam.mode}</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-mono text-[9px] uppercase">Frequency</span>
                      <span className="text-slate-800 font-semibold block mt-0.5">{exam.frequency}</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-50 pt-4 space-y-2 text-xs">
                    <div>
                      <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider font-mono">Admission Pattern Structure</h4>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">{exam.pattern}</p>
                    </div>
                    <div className="pt-2">
                      <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider font-mono">Prerequisite Eligibility</h4>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">{exam.eligibility}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">Verified: {exam.lastUpdated}</span>
                    <a
                      href={exam.officialWebsite}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 px-4 py-2 rounded-xl transition-colors inline-flex items-center gap-1"
                    >
                      Official Website <Globe className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 5: CAREER PATHS */}
        {currentPage === "careers" && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                Comprehensive Professional Career Outlooks
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Analyze real-world job responsibilities, compensation trajectories, and recruitment trends across various biological disciplines.
              </p>
            </div>

            <div className="space-y-6">
              {CAREER_PATHS.map((career) => (
                <div key={career.id} className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="font-sans font-bold text-slate-900 text-lg md:text-xl">
                        {career.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Education: {career.educationRequired}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                      <span className={`text-xs font-bold font-mono px-3 py-1 rounded-full ${
                        career.growthRate === "High"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                          : "bg-indigo-50 text-indigo-800 border border-indigo-100"
                      }`}>
                        📈 {career.growthRate} Growth
                      </span>
                      <span className="text-xs font-bold font-mono bg-slate-50 text-slate-800 border border-slate-200 px-3 py-1 rounded-full">
                        💼 {career.averageSalary} Avg
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-bold text-slate-800 uppercase tracking-wider font-mono text-[10px]">Job Responsibilities & Scope</h4>
                        <p className="mt-1 leading-relaxed text-slate-600">{career.jobRoleDescription}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 uppercase tracking-wider font-mono text-[10px] mt-4">Industry Growth Outlook</h4>
                        <p className="mt-1 leading-relaxed text-slate-600">{career.outlook}</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                      <div>
                        <h4 className="font-bold text-slate-800 uppercase tracking-wider font-mono text-[10px]">Academic Training Difficulty</h4>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className={`w-4.5 h-2 rounded-full ${
                                star <= (career.difficulty === "High" ? 5 : career.difficulty === "Medium" ? 3.5 : 2)
                                  ? "bg-amber-500"
                                  : "bg-slate-200"
                              }`}
                            />
                          ))}
                          <span className="text-xs font-bold text-slate-700 ml-1">
                            {career.difficulty}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-slate-800 uppercase tracking-wider font-mono text-[10px]">Top Recruiting Entities & Employers</h4>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {career.topRecruiters.map((rec, idx) => (
                            <span key={idx} className="bg-white border border-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-lg">
                              {rec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 font-mono pt-4 border-t border-slate-50 flex justify-between">
                    <span>Source: WHO, Glassdoor, and National Salary Registries</span>
                    <span>Verified: {career.lastUpdated}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 6: SCHOLARSHIPS */}
        {currentPage === "scholarships" && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                Available Academic Scholarships Directory
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Obtain critical funding resources from non-government foundations and state welfare funds to support your medical studies.
              </p>
            </div>

            {/* Filter Toggle */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex gap-4 items-center shadow-sm text-xs">
              <span className="font-bold text-slate-700">Quick Filters:</span>
              <button
                onClick={() => setScholarshipsFilter(!scholarshipsFilter)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  scholarshipsFilter
                    ? "bg-rose-600 text-white"
                    : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                🚨 Show Closing Soon Only
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SCHOLARSHIPS.filter((s) => !scholarshipsFilter || s.isClosingSoon).map((sch) => {
                const isFav = isBookmarked(sch.id, "scholarship");
                return (
                  <div
                    key={sch.id}
                    className={`bg-white border rounded-3xl p-6 shadow-sm space-y-4 relative flex flex-col justify-between ${
                      sch.isClosingSoon
                        ? "border-rose-200 ring-2 ring-rose-500/5"
                        : "border-slate-100"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-xs text-slate-400 block font-mono">Provided by: {sch.provider}</span>
                          <h3 className="font-sans font-bold text-slate-900 text-base md:text-lg mt-1">{sch.name}</h3>
                        </div>
                        <button
                          onClick={() => toggleBookmark(sch.id, "scholarship")}
                          className="text-slate-400 hover:text-teal-700 transition-colors"
                          title="Save Scholarship"
                        >
                          <Bookmark className={`w-4.5 h-4.5 ${isFav ? "fill-teal-600 text-teal-600" : ""}`} />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs pt-4">
                        <div className="bg-slate-50 p-2.5 rounded-xl">
                          <span className="text-slate-400 block font-mono text-[9px] uppercase">Award Amount</span>
                          <span className="text-slate-800 font-bold block mt-0.5">{sch.amount}</span>
                        </div>
                        <div className={`p-2.5 rounded-xl border ${
                          sch.isClosingSoon
                            ? "bg-rose-50 border-rose-100 text-rose-900"
                            : "bg-slate-50 border-slate-200 text-slate-800"
                        }`}>
                          <span className="text-[9px] font-mono uppercase block text-slate-400">Closing Date</span>
                          <span className="font-bold block mt-0.5">{sch.closingDate}</span>
                        </div>
                      </div>

                      <div className="pt-4 space-y-2 text-xs">
                        <div>
                          <h4 className="font-bold text-slate-800 text-[10px] uppercase font-mono">Funding Scope & Description</h4>
                          <p className="text-slate-600 leading-relaxed mt-0.5">{sch.description}</p>
                        </div>
                        <div className="pt-2">
                          <h4 className="font-bold text-slate-800 text-[10px] uppercase font-mono">Qualifying Eligibility Criteria</h4>
                          <p className="text-slate-600 leading-relaxed mt-0.5">{sch.eligibility}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-4">
                      <span className="text-[9px] text-slate-400 font-mono">Last verified: {sch.lastUpdated}</span>
                      <a
                        href={sch.applyLink}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2 px-4 rounded-xl transition-colors flex items-center gap-1.5 shadow"
                      >
                        Apply on Portal <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PAGE 7: BLOG */}
        {currentPage === "blog" && (
          <div className="space-y-6">
            
            {/* If we are reading a specific post, render the article view */}
            {activeBlogPostId ? (
              (() => {
                const post = BLOG_POSTS.find((p) => p.id === activeBlogPostId)!;
                return (
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-sm space-y-6 max-w-3xl mx-auto">
                    {/* Back header button */}
                    <button
                      onClick={() => setActiveBlogPostId(null)}
                      className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-200/60"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back to Guides
                    </button>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                        <span className="bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded">
                          {post.category}
                        </span>
                        <span>Published: {post.publishDate}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-900 leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed italic text-sm border-l-4 border-teal-500 pl-4 py-1 bg-slate-50/50 rounded-r-lg">
                        "{post.excerpt}"
                      </p>
                    </div>

                    <div className="h-64 md:h-80 bg-slate-100 rounded-2xl overflow-hidden">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Rich text simulated rendering */}
                    <article className="prose prose-slate max-w-none text-xs md:text-sm text-slate-700 space-y-4 leading-relaxed">
                      {post.content.split("\n\n").map((para, idx) => {
                        // Check if it's a section heading
                        if (para.startsWith("### ")) {
                          return (
                            <h4 key={idx} className="font-sans font-bold text-slate-900 text-sm md:text-base pt-3 border-b border-slate-100 pb-1.5">
                              {para.replace("### ", "")}
                            </h4>
                          );
                        }
                        if (para.startsWith("- **")) {
                          // Bulleted bold item
                          return (
                            <div key={idx} className="pl-4 border-l-2 border-slate-200 my-2">
                              {para.split("\n").map((line, lIdx) => (
                                <p key={lIdx} className="my-1 text-xs md:text-sm">{line.replace("- ", "")}</p>
                              ))}
                            </div>
                          );
                        }
                        return <p key={idx}>{para}</p>;
                      })}
                    </article>

                    {/* Author block with verified policy sign-off */}
                    <div className="p-5 bg-slate-50 border border-slate-200/60 rounded-2xl flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono uppercase block">Author Credits</span>
                        <span className="text-xs font-bold text-slate-900">{post.author}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 font-bold block font-mono">
                          ✓ EDITORIAL POLICY APPROVED
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              // Blog Posts Feed Index
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-slate-900">
                    PCB Counseling Guidance & Strategy Logs
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Discover practical studies schedules, test-hall checklists, subject micro-reading methodologies, and non-NEET options.
                  </p>
                </div>

                {/* Filters Row */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 justify-between items-center shadow-sm">
                  <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search articles by text..."
                      value={blogSearch}
                      onChange={(e) => setBlogSearch(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {BLOG_POSTS.filter((post) => {
                    return post.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(blogSearch.toLowerCase());
                  }).map((post) => (
                    <div key={post.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="h-44 relative bg-slate-100">
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-3 left-3 bg-teal-900/90 text-white font-mono text-[9px] uppercase px-2 py-0.5 rounded font-bold">
                            {post.category}
                          </span>
                        </div>
                        
                        <div className="p-5 space-y-2">
                          <span className="text-[10px] text-slate-400 font-mono block">
                            {post.publishDate} • {post.readTime}
                          </span>
                          <h3 className="font-sans font-bold text-slate-900 text-base leading-snug line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <button
                          onClick={() => setActiveBlogPostId(post.id)}
                          className="w-full text-center bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold py-2 rounded-xl transition-colors"
                        >
                          Read Article Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PAGE 8: ABOUT US */}
        {currentPage === "about" && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                Who We Are
              </span>
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-slate-900">
                Guiding the Next Generation of Life Science Professionals
              </h2>
              <p className="text-xs text-slate-500">
                PCB Path Finder was founded to solve the informational asymmetry high-school science students face.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 text-xs md:text-sm text-slate-600 leading-relaxed">
              <h3 className="font-sans font-extrabold text-slate-900 text-base">Our Core Editorial Standards</h3>
              <p>
                As a counseling platform, our responsibility is to protect the aspirations of young students. We commit to a strict editorial framework to guarantee quality:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 space-y-1.5">
                  <span className="text-xl">🛡️</span>
                  <h4 className="font-bold text-slate-800 text-xs">Verified Data Sources</h4>
                  <p className="text-[11px] leading-normal text-slate-500">
                    We only extract fee schedules, seats, and test durations from official Gazettes, the National Medical Commission, Dental Council, and Veterinary Council directories.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 space-y-1.5">
                  <span className="text-xl">📅</span>
                  <h4 className="font-bold text-slate-800 text-xs">Last-Updated Seals</h4>
                  <p className="text-[11px] leading-normal text-slate-500">
                    Tuition fees alter yearly based on court decisions or seat matrices. Every single course and college list clearly reports the date of its last validation check.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/50 space-y-1.5">
                  <span className="text-xl">⚖️</span>
                  <h4 className="font-bold text-slate-800 text-xs">Fact vs Opinion</h4>
                  <p className="text-[11px] leading-normal text-slate-500">
                    All statistical thresholds, test marks, and academic rules are categorized as static facts. Student subjective feedback, difficulty scores, and preparation tips are labeled as advisor opinions.
                  </p>
                </div>
              </div>

              <h3 className="font-sans font-extrabold text-slate-900 text-base pt-4 border-t border-slate-50">Monetization Integrity Policy</h3>
              <p>
                Operating a fast, secure website requires active server hosting and indexing costs. We fulfill these financial requirements through:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong>Sponsored Institution Showcases:</strong> Colleges paying to be highlighted are clearly designated with premium <em>SPONSORED</em> and <em>FEATURED</em> badge markings. We never alter factual fee indices or hide unfavorable ratings for paying partners.
                </li>
                <li>
                  <strong>Affiliate Bookstore Integrations:</strong> Our prep book links redirect to Amazon. If a purchase completes, we receive a small, non-altering affiliate fee at no extra cost to the buyer.
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* PAGE 9: CONTACT */}
        {currentPage === "contact" && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Sidebar Details */}
            <div className="bg-gradient-to-br from-teal-800 to-emerald-950 text-white rounded-3xl p-6 space-y-6 shadow-sm">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] text-teal-300 font-bold uppercase block tracking-widest">Office Support Desk</span>
                <h3 className="font-sans font-extrabold text-lg">Direct Counselor Hotline</h3>
                <p className="text-xs text-teal-100/80 leading-relaxed">
                  Have a quick question regarding NEET cutoffs or private college seat allocations?
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Phone className="w-4 h-4 text-teal-300" />
                  </div>
                  <div>
                    <span className="text-teal-300 block font-mono text-[9px] uppercase">Counseling Hotline</span>
                    <span className="font-semibold">+91-80-60201099</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Mail className="w-4 h-4 text-teal-300" />
                  </div>
                  <div>
                    <span className="text-teal-300 block font-mono text-[9px] uppercase">Academic Queries</span>
                    <span className="font-semibold">advisor@pcbpathfinder.org</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] text-teal-200/60 leading-relaxed">
                📍 Head Office: PCB Counseling Advisory Hub, 4th Block Jayanagar, Bangalore, KA, India. 560011.
              </div>
            </div>

            {/* Email form */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 md:col-span-2 shadow-sm space-y-6">
              <div>
                <h3 className="font-sans font-extrabold text-slate-900 text-lg">Send an Academic Query</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Our certified counselor representatives usually respond within 24 working hours.
                </p>
              </div>

              {contactSuccess ? (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-5 rounded-2xl text-xs space-y-1">
                  <h4 className="font-bold flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" /> Query Submitted Successfully!
                  </h4>
                  <p className="text-slate-600">
                    We have received your message and allocated ticket #P-{Math.floor(Math.random() * 90000 + 10000)}. Our lead PCB counselor will email you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-600 font-semibold">Student / Parent Name <span className="text-rose-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-600 font-semibold">Contact Email <span className="text-rose-500">*</span></label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-600 font-semibold">Primary Query Subject</label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500"
                      placeholder="e.g., Veterinary admissions cutoffs or budget limits"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-600 font-semibold">Detailed Query Description <span className="text-rose-500">*</span></label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500"
                      placeholder="Mention your high school percentage, competitive exam rankings (if any), and budget preference..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-950 text-white font-bold py-3 px-6 rounded-xl transition-all shadow shadow-slate-900/15"
                  >
                    Submit Query Ticket
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </main>

      {/* BOOKMARKS FLOATING RIGHT DRAWER SLIDE PANEL */}
      {isBookmarksOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end">
          <div className="bg-white max-w-sm w-full h-full p-6 shadow-2xl flex flex-col justify-between border-l border-slate-100 overflow-y-auto">
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="font-sans font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                  <Bookmark className="w-4.5 h-4.5 text-teal-600" /> Saved Counseling Bookmarks
                </h3>
                <button
                  onClick={() => setIsBookmarksOpen(false)}
                  className="p-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Saved Courses List */}
              <div className="space-y-3">
                <h4 className="font-mono text-[10px] font-bold text-slate-400 tracking-wider uppercase">Saved Courses ({bookmarks.courses.length})</h4>
                {bookmarks.courses.length === 0 ? (
                  <span className="text-xs text-slate-400 italic block pl-1">No courses saved yet.</span>
                ) : (
                  <div className="space-y-2">
                    {bookmarks.courses.map((id) => {
                      const c = COURSES.find((course) => course.id === id);
                      if (!c) return null;
                      return (
                        <div key={id} className="bg-slate-50 border border-slate-200/60 p-3 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-slate-800">{c.name}</span>
                            <span className="text-[10px] text-slate-400 block truncate max-w-[180px]">{c.fullName}</span>
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <button
                              onClick={() => { setSelectedCourseId(c.id); setIsBookmarksOpen(false); }}
                              className="text-[10px] bg-white text-teal-700 hover:text-teal-800 border border-slate-200 px-2 py-1 rounded"
                            >
                              View
                            </button>
                            <button
                              onClick={() => toggleBookmark(c.id, "course")}
                              className="text-slate-400 hover:text-rose-600 p-0.5"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Saved Colleges List */}
              <div className="space-y-3 pt-2">
                <h4 className="font-mono text-[10px] font-bold text-slate-400 tracking-wider uppercase">Saved Colleges ({bookmarks.colleges.length})</h4>
                {bookmarks.colleges.length === 0 ? (
                  <span className="text-xs text-slate-400 italic block pl-1">No colleges saved yet.</span>
                ) : (
                  <div className="space-y-2">
                    {bookmarks.colleges.map((id) => {
                      const col = COLLEGES.find((c) => c.id === id);
                      if (!col) return null;
                      return (
                        <div key={id} className="bg-slate-50 border border-slate-200/60 p-3 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-slate-800 block truncate max-w-[180px]">{col.name}</span>
                            <span className="text-[10px] text-slate-400 block">{col.location}</span>
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <button
                              onClick={() => { setSelectedCollegeId(col.id); setIsBookmarksOpen(false); }}
                              className="text-[10px] bg-white text-teal-700 hover:text-teal-800 border border-slate-200 px-2 py-1 rounded"
                            >
                              View
                            </button>
                            <button
                              onClick={() => toggleBookmark(col.id, "college")}
                              className="text-slate-400 hover:text-rose-600 p-0.5"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Saved Scholarships List */}
              <div className="space-y-3 pt-2">
                <h4 className="font-mono text-[10px] font-bold text-slate-400 tracking-wider uppercase">Saved Scholarships ({bookmarks.scholarships.length})</h4>
                {bookmarks.scholarships.length === 0 ? (
                  <span className="text-xs text-slate-400 italic block pl-1">No scholarships saved yet.</span>
                ) : (
                  <div className="space-y-2">
                    {bookmarks.scholarships.map((id) => {
                      const sch = SCHOLARSHIPS.find((s) => s.id === id);
                      if (!sch) return null;
                      return (
                        <div key={id} className="bg-slate-50 border border-slate-200/60 p-3 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-slate-800 block truncate max-w-[180px]">{sch.name}</span>
                            <span className="text-[10px] text-rose-700 font-bold block">{sch.closingDate}</span>
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <button
                              onClick={() => toggleBookmark(sch.id, "scholarship")}
                              className="text-slate-400 hover:text-rose-600 p-0.5"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

            <button
              onClick={() => {
                setBookmarks({ courses: [], colleges: [], scholarships: [] });
                setIsBookmarksOpen(false);
              }}
              className="mt-8 w-full py-2 border border-rose-200 hover:bg-rose-50 text-rose-600 font-semibold text-xs rounded-xl transition-colors"
            >
              Clear All Bookmarks
            </button>
          </div>
        </div>
      )}

      {/* FOOTER SECTION */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 px-4 md:px-6 mt-16 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1 Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-extrabold shadow">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <span className="font-display font-bold text-sm text-white block">
                PCB Path Finder
              </span>
            </div>
            <p className="leading-relaxed text-slate-500">
              The premier counselor-verified directories portal for high-school science aspirants to map career opportunities across medical, veterinary, alternative healing, and biotechnology industries.
            </p>
          </div>

          {/* Col 2 Quick links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold font-mono text-[10px] uppercase tracking-wider">Academic Portals</h4>
            <ul className="space-y-2">
              {navLinks.slice(0, 5).map((l) => (
                <li key={l.id}>
                  <button onClick={() => setCurrentPage(l.id)} className="hover:text-white transition-colors">{l.label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 secondary links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold font-mono text-[10px] uppercase tracking-wider">Verification Resources</h4>
            <ul className="space-y-2">
              {navLinks.slice(5).map((l) => (
                <li key={l.id}>
                  <button onClick={() => setCurrentPage(l.id)} className="hover:text-white transition-colors">{l.label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 monetization disclaimer */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold font-mono text-[10px] uppercase tracking-wider">Portal Transparency & Policy</h4>
            <p className="leading-relaxed text-slate-500">
              We fully comply with consumer protection guidelines. Any paid/sponsored college showcase listings are strictly tagged and isolated to safeguard unbiased choice vectors. Textbook suggestions are mapped via certified Amazon affiliate link systems.
            </p>
          </div>

        </div>

        {/* Base Copyright */}
        <div className="max-w-7xl mx-auto border-t border-slate-800 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-600 gap-2">
          <span>© 2026 PCB Path Finder Portal Services. All Rights Reserved. Created by Google AI Studio Build.</span>
          <div className="flex gap-4">
            <button onClick={() => setCurrentPage("about")} className="hover:text-slate-400 transition-colors">Editorial Guidelines</button>
            <span>•</span>
            <button onClick={() => setCurrentPage("contact")} className="hover:text-slate-400 transition-colors">Counselor Helpdesk</button>
          </div>
        </div>
      </footer>

      {/* MODALS POPUPS WIRE UP */}
      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectCourse={(id) => {
          setSelectedCourseId(id);
        }}
        isBookmarked={isBookmarked}
        toggleBookmark={toggleBookmark}
      />

      <CourseDetailModal
        course={activeCourse}
        onClose={() => setSelectedCourseId(null)}
        isBookmarked={isBookmarked}
        toggleBookmark={toggleBookmark}
        onAddToCompare={(c) => {
          addToCompare(c);
        }}
        isInComparison={(id) => comparedCourseIds.includes(id)}
      />

      <CollegeDetailModal
        college={activeCollege}
        onClose={() => setSelectedCollegeId(null)}
        isBookmarked={isBookmarked}
        toggleBookmark={toggleBookmark}
      />

    </div>
  );
}
