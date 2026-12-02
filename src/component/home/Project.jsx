"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Eazy minds",
    category: "Health Services",
    image: "/portfolio-img/web1.png",
    live: "https://eazymindsbh.com/",
    vercel: "https://easy-minds.vercel.app/",
  },
  {
    title: "Dadi-Industries",
    category: "Achaar & candy Store",
    image: "/portfolio-img/web5.png",
    live: "https://dadi-industries.com/",
    vercel: "https://dadi-industries-9s28.vercel.app/",
  },
  {
    title: "Med Integrity Group",
    category: "Medical Services",
    image: "/portfolio-img/web2.png",
    live: "https://medintegrity-group.com/",
    vercel: "https://medintegrity-group.vercel.app/",
  },
  {
    title: "Brian Bartlett",
    category: "Transportation",
    logo: { name: "BRIAN BARTLETT", subtitle: "Trucking Transportation" },
    live: "https://barlettholdings.org/",
    vercel: "https://rederij-frisium-bv.vercel.app/",
  },
  {
    title: "Bar and Nightclub",
    category: "Bar & Nightclub",
    image: "/portfolio-img/web8.webp",
    live: "https://kyvoholdings.com/",
    vercel: "https://thepearlnightclub-beige.vercel.app/",
  },
  {
    title: "Event Planner",
    category: "Event Organiser Website",
    image: "/portfolio-img/web9.webp",
    live: "https://healthexpressambulette.com/",
    vercel: "https://kyvo-holdings.vercel.app/",
  },
  {
    title: "MCH Innovations",
    category: "Tech Services",
    image: "/portfolio-img/web3.png",
    live: "https://mchinnovations.com/",
    vercel: "https://victor-micah.vercel.app/",
  },
  {
    title: "Andre Loonstra",
    category: "Storage & Transport",
    image: "/portfolio-img/web4.png",
    live: "https://andreloonstrabeheer.com/",
    vercel: "https://transport-gray-zeta.vercel.app/",
  },
  {
    title: "Trekking Website",
    category: "Trekking Website",
    image: "/portfolio-img/web6.png",
    live: "https://trekking-orcin.vercel.app/",
    vercel: "https://trekking-orcin.vercel.app/",
  },
];

function ActionButtons({ live, vercel, compact = false }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2.5 ${
        compact ? "mt-3" : "mt-4"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <a
        href={live}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-md bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-neutral-200"
      >
        Live
      </a>
      <a
        href={vercel}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-md border border-white/40 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
      >
        Local Deploy
      </a>
    </div>
  );
}

export default function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleCardToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="portfolio"
      className="scroll-mt-6 overflow-hidden bg-[#202020] px-6 py-24 text-white sm:px-14 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mx-auto text-center">Selected Work</p>
          <h2 className="mt-3 text-center text-4xl font-bold sm:text-5xl">
            Latest Projects
          </h2>
        </motion.div>

        {/* Projects Grid with Stagger Animation */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => handleCardToggle(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCardToggle(index);
                  }
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative cursor-pointer overflow-hidden rounded-lg border border-white/20 bg-white text-left shadow-md transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                {/* Preview Area */}
                {project.logo ? (
                  <div className="flex h-52 w-full flex-col items-center justify-center px-4 text-center text-[#071f38]">
                    <p className="text-2xl font-bold tracking-wide sm:text-3xl">
                      {project.logo.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-[0.2em]">
                      {project.logo.subtitle}
                    </p>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[1/1] h-52 w-full object-contain p-2 transition duration-500"
                  />
                )}

                {/* Mobile Tap Hint (hidden once expanded or on desktop) */}
                {!isOpen && (
                  <div className="flex items-center justify-between border-t border-black/10 bg-neutral-100 px-4 py-2.5 text-xs font-medium text-neutral-700 lg:hidden">
                    <span className="truncate font-semibold text-neutral-900">
                      {project.title}
                    </span>
                    <span className="ml-2 shrink-0 text-[11px] text-neutral-500">
                      Tap for details
                    </span>
                  </div>
                )}

                {/* Mobile Expandable Details (shown only after tapping card) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="mobile-details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden bg-neutral-950 text-white lg:hidden"
                    >
                      <div className="p-4 text-center">
                        <p className="mx-auto w-fit rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-black">
                          {project.category}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold tracking-wide">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                          {project.description}
                        </p>
                        <ActionButtons
                          live={project.live}
                          vercel={project.vercel}
                          compact
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Desktop Hover Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-6 pt-14 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 lg:block">
                  <p className="mx-auto w-fit rounded-full bg-white px-2.5 py-1 text-center text-xs font-semibold uppercase tracking-[0.25em] text-black">
                    {project.category}
                  </p>
                  <p className="mt-2 text-center text-xl font-semibold tracking-widest text-white">
                    {project.title}
                  </p>
                  <ActionButtons live={project.live} vercel={project.vercel} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}