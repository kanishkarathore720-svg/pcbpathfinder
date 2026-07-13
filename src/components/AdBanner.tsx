import React, { useState } from "react";
import { ExternalLink, BookOpen, ShoppingBag, Info, X } from "lucide-react";

export function TopBannerAd() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div id="top-banner-ad" className="bg-gradient-to-r from-emerald-600 via-teal-700 to-cyan-600 text-white text-xs md:text-sm py-2 px-4 shadow-sm relative transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pr-8 text-center md:text-left gap-1 md:gap-4">
        <div className="flex items-center gap-2">
          <span className="bg-white/20 text-white font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-white/30">
            Sponsored Ad
          </span>
          <span className="font-medium">
            🎯 Crack NEET 2027 with absolute confidence! Get "NEET Biology Mastermind" with 25% launch discount.
          </span>
        </div>
        <a
          href="https://amazon.com"
          target="_blank"
          referrerPolicy="no-referrer"
          className="underline font-bold hover:text-emerald-100 flex items-center gap-1 inline-flex whitespace-nowrap"
        >
          Buy Now on Amazon <ExternalLink className="w-3.5 h-3.5 inline" />
        </a>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-1"
        aria-label="Close ad"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function SidebarAd() {
  return (
    <div id="sidebar-ad" className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col gap-3">
      <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-400 tracking-wider uppercase">
        Advertisement
      </div>
      <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mt-1">
        Affiliate Partner
      </div>
      <h4 className="font-sans font-semibold text-slate-800 text-sm leading-snug">
        Online NEET Mock Test Series & Live Doubt Solving Sessions by Dr. Bhatia Academy
      </h4>
      <p className="text-xs text-slate-600 leading-relaxed">
        Get real-time exam hall simulation, curated test analysis report by rankers, and 12,000+ chapter-wise question banks.
      </p>
      <div className="flex items-center justify-between pt-1 border-t border-slate-100 mt-2">
        <span className="text-xs font-mono font-semibold text-slate-700 bg-slate-200/60 px-2 py-0.5 rounded">
          Promo: PCBPATH26
        </span>
        <a
          href="https://academy-example.com"
          target="_blank"
          referrerPolicy="no-referrer"
          className="text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 px-3.5 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
        >
          Enroll Free <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export function AffiliateBooksList() {
  const books = [
    {
      title: "NCERT Biology Fingertips (Class 11 & 12)",
      description: "Must-have objective biology question bank for thorough NEET revision.",
      price: "₹720",
      discount: "15% Off",
      link: "https://amazon.com",
    },
    {
      title: "Concept of Physics by HC Verma (Part 1 & 2)",
      description: "The gold standard book for logical physics concepts and deep numeric practice.",
      price: "₹950",
      discount: "10% Off",
      link: "https://amazon.com",
    },
    {
      title: "Modern Approach to Inorganic Chemistry by JD Lee",
      description: "Comprehensive study and analytical comparisons of periodic trends.",
      price: "₹610",
      discount: "12% Off",
      link: "https://amazon.com",
    }
  ];

  return (
    <div id="affiliate-books" className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-emerald-700" />
        <h3 className="font-sans font-bold text-slate-900 text-lg">
          Recommended Prep Resources & Textbooks
        </h3>
        <span className="text-[10px] text-slate-400 font-mono ml-auto flex items-center gap-1">
          <Info className="w-3 h-3" /> Affiliate Disclosure
        </span>
      </div>
      <p className="text-xs text-slate-600 mb-4 leading-relaxed">
        To support our portal, we link to verified books that medical educators highly recommend. As an Amazon Associate, we earn a tiny commission from qualifying purchases at absolutely zero extra cost to you.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.map((book, index) => (
          <div key={index} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  {book.discount}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-700">{book.price}</span>
              </div>
              <h4 className="font-sans font-bold text-slate-900 text-sm line-clamp-1 mb-1">
                {book.title}
              </h4>
              <p className="text-xs text-slate-500 leading-normal line-clamp-2">
                {book.description}
              </p>
            </div>
            <a
              href={book.link}
              target="_blank"
              referrerPolicy="no-referrer"
              className="mt-4 text-xs font-semibold text-center text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Buy on Amazon
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
