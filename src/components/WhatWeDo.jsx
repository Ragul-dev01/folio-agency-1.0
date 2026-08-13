const WhatWeDo = () => {
  return (
    <section
      id="whatwedo"
      className="relative min-h-screen overflow-hidden bg-[#faf8fc] px-6 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-24"
    >
      {/* Decorative background curves */}
      <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full border border-[#d8d5ff] opacity-70" />
      <div className="pointer-events-none absolute left-20 top-36 h-56 w-56 rounded-full border border-[#d8d5ff] opacity-60" />
      <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full border border-[#d8d5ff] opacity-50" />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-[1180px]">

        {/* Section heading */}
        <div className="mb-10 md:mb-12 lg:mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-sm font-semibold tracking-wide text-[#5368ee]">
              02.
            </span>

            <span className="text-sm font-semibold tracking-wide text-[#5368ee]">
              What We Do
            </span>
          </div>

          <div className="flex items-start justify-between gap-8">
            <h2 className="max-w-[760px] text-4xl font-bold leading-[1.08] tracking-[-1.5px] text-[#24243f] sm:text-5xl md:text-6xl lg:text-[58px]">
              We Make Designs that
              <br />
              Lead and Inspire.
            </h2>

            {/* Navigation arrows */}
            <div className="hidden shrink-0 items-center gap-5 pt-1 md:flex">
              <button
                type="button"
                aria-label="Previous"
                className="flex h-10 w-10 items-center justify-center text-[#25253f] transition-transform duration-200 hover:-translate-x-1"
              >
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M15 18l-6-6 6-6"
                  />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Next"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#586be9] text-white shadow-md transition-all duration-200 hover:scale-105"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M9 6l6 6-6 6"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile arrows */}
        <div className="mb-8 flex items-center justify-end gap-4 md:hidden">
          <button
            type="button"
            aria-label="Previous"
            className="flex h-10 w-10 items-center justify-center text-[#25253f]"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M15 18l-6-6 6-6"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#586be9] text-white"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M9 6l6 6-6 6"
              />
            </svg>
          </button>
        </div>

        {/* Services container */}
        <div className="relative overflow-hidden rounded-[30px] bg-white px-5 py-8 shadow-[0_20px_60px_rgba(40,40,80,0.06)] sm:px-8 md:px-10 md:py-10 lg:px-12 lg:py-12">

          <div className="grid grid-cols-1 md:grid-cols-4">

            {/* Strategy */}
            <div className="group flex min-h-[260px] flex-col items-center justify-center px-4 py-8 text-center md:min-h-[360px]">
              <div className="mb-8 flex h-[105px] w-[105px] items-center justify-center rounded-full bg-[#d9f0ff] transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/assests/strategy.png"
                  alt="Strategy"
                  className="h-[82px] w-[82px] object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold text-[#5368ee]">
                Strategy
              </h3>
            </div>

            {/* Branding - highlighted exactly like Figma */}
            <div className="relative flex min-h-[260px] flex-col items-center justify-center rounded-[28px] bg-[#586be9] px-4 py-8 text-center shadow-lg md:min-h-[405px] md:-my-8 lg:-my-12">
              <div className="mb-8 flex h-[105px] w-[105px] items-center justify-center rounded-full bg-[#8174f2]">
                <img
                  src="/assests/branding.png"
                  alt="Branding"
                  className="h-[82px] w-[82px] object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold text-white">
                Branding
              </h3>
            </div>

            {/* Interactive */}
            <div className="group flex min-h-[260px] flex-col items-center justify-center px-4 py-8 text-center md:min-h-[360px]">
              <div className="mb-8 flex h-[105px] w-[105px] items-center justify-center rounded-full bg-[#ffbf7a] transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/assests/interactive.png"
                  alt="Interactive"
                  className="h-[82px] w-[82px] object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold text-[#5368ee]">
                Interactive
              </h3>
            </div>

            {/* Communication */}
            <div className="group flex min-h-[260px] flex-col items-center justify-center px-4 py-8 text-center md:min-h-[360px]">
              <div className="mb-8 flex h-[105px] w-[105px] items-center justify-center rounded-full bg-[#f7a2c5] transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/assests/communication.png"
                  alt="Communication"
                  className="h-[82px] w-[82px] object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold text-[#5368ee]">
                Communication
              </h3>
            </div>

          </div>
        </div>

        {/* Achievement section */}
        <div className="mt-24 grid items-center gap-12 lg:mt-32 lg:grid-cols-2">

          {/* Achievement image */}
          <div className="flex justify-center lg:justify-start">
            <img
              src="/assests/achievement.png"
              alt="Achievement"
              className="w-full max-w-[420px] object-contain"
            />
          </div>

          {/* Achievement content */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-semibold tracking-wide text-[#5368ee]">
                03.
              </span>

              <span className="text-sm font-semibold tracking-wide text-[#5368ee]">
                Achievement
              </span>
            </div>

            <p className="mb-8 max-w-xl text-base font-semibold leading-relaxed text-gray-700 md:text-lg">
              A design team building a curated marketplace for UI designers.
            </p>

            <div className="text-7xl font-bold leading-none text-[#586be9] md:text-8xl">
              68
            </div>

            <p className="mt-5 text-lg font-semibold text-[#25253f]">
              😎 Successful Projects
            </p>
          </div>
        </div>

      </div>

      {/* Bottom navigation dots */}
      <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#586be9]" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
      </div>
    </section>
  );
};

export default WhatWeDo;