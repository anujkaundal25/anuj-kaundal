"use client";

import { useEffect, useState } from "react";
import { Header } from "@/component/ui/Header";

export default function SiteLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const aboutSection = document.getElementById("about");
    if (!aboutSection) return;

    const updateVisibility = () => {
      setShowBackToTop(aboutSection.getBoundingClientRect().bottom <= 0);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <div className="bg-[#292929]">
      <Header isOpen={isSidebarOpen} onOpenChange={setIsSidebarOpen} />
      <main
        className={`transition-[margin] duration-300 ease-in-out ${
          isSidebarOpen ? "md:ml-[23%]" : "ml-0"
        }`}
      >
        {children}
      </main>
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#111] text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 12l7-7 7 7M12 5v14"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
