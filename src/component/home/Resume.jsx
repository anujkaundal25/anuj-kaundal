const resumeImage = "/resume/anuj-kaundal-cv.jpg";

const focusAreas = ["React.js", "Next.js", "Node.js", "MongoDB"];

function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="relative isolate overflow-hidden bg-[#171717] px-6 py-24 text-white sm:px-14 lg:px-24"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#155fd0]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-white/5 blur-[110px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="section-label">Career</p>
          <h2
            id="resume-heading"
            className="mt-6 max-w-xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            A closer look at my journey.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/65">
            Explore my experience, technical skills, education, and
            certifications in my resume.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={resumeImage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View resume
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M7 17 17 7M8 7h9v9"
                />
              </svg>
            </a>
            <a
              href={resumeImage}
              download="Anuj-Kaundal-Resume.jpg"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Download JPG
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
                />
              </svg>
            </a>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
              Core technologies
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/75"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <div className="mb-3 flex items-center justify-between px-1 text-xs uppercase tracking-[0.18em] text-white/45">
            <span>Resume preview</span>
          </div>
          <a
            href={resumeImage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open full-size resume in a new tab"
            className="group block overflow-hidden rounded-2xl p-2 shadow-[0_30px_90px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={resumeImage}
              alt="Resume of Anuj Kaundal, web developer"
              className="mx-auto block max-h-[72vh] w-full rounded-lg object-contain object-top"
            />
          </a>
          <p className="mt-3 text-center text-xs text-white/40">
            Select the preview to open it at full size.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Resume;
