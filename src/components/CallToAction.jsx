import React from "react";

const CallToAction = () => {
  return (
    <section className="w-full bg-white overflow-hidden">

      {/* =====================================================
          CTA SECTION
      ===================================================== */}

      <div
        className="
          relative
          w-full
          max-w-7xl
          mx-auto
          px-5
          sm:px-8
          md:px-12
          lg:px-16
          py-16
          sm:py-20
          lg:py-24
        "
      >

        {/* ===================================================
            CTA IMAGE CONTAINER
        =================================================== */}

        <div className="relative w-full">

          {/* =================================================
              BACKGROUND IMAGE

              calltoaction.png already contains:
              - blue background
              - phone
              - pencil
              - cursor
              - pink shape
          ================================================= */}

          <img
            src="/assests/calltoaction.png"
            alt="Call to action"
            className="
              block
              w-full
              h-auto
              object-contain
              select-none
            "
          />


          {/* =================================================
              TEXT OVERLAY
          ================================================= */}

          <div
            className="
              absolute
              top-[18%]
              right-[10%]
              w-[42%]
              text-left
              text-white
            "
          >

            {/* Small Label */}

            <p
              className="
                uppercase
                tracking-[3px]
                xl:tracking-[4px]
                text-[8px]
                sm:text-[9px]
                md:text-[10px]
                lg:text-xs
                font-semibold
                mb-3
                sm:mb-4
                lg:mb-5
              "
            >
              05. &nbsp; Call to action
            </p>


            {/* Heading */}

            <h1
              className="
                font-bold
                leading-[0.95]
                text-[20px]
                sm:text-[26px]
                md:text-[34px]
                lg:text-[42px]
                xl:text-[48px]
              "
            >
              We Are
            </h1>

            <h1
              className="
                font-bold
                leading-[0.95]
                text-[20px]
                sm:text-[26px]
                md:text-[34px]
                lg:text-[42px]
                xl:text-[48px]
              "
            >
              Looking for
            </h1>

            <h1
              className="
                font-bold
                leading-[0.95]
                text-[20px]
                sm:text-[26px]
                md:text-[34px]
                lg:text-[42px]
                xl:text-[48px]
              "
            >
              Talented
            </h1>

            <h1
              className="
                font-bold
                leading-[0.95]
                text-[20px]
                sm:text-[26px]
                md:text-[34px]
                lg:text-[42px]
                xl:text-[48px]
              "
            >
              Designers
            </h1>


            {/* Apply Now */}

            <button
              className="
                mt-4
                sm:mt-5
                lg:mt-7
                bg-white
                text-[#6275FF]
                font-semibold
                text-[9px]
                sm:text-[10px]
                md:text-xs
                lg:text-sm
                px-4
                sm:px-5
                md:px-6
                lg:px-7
                py-2
                sm:py-2.5
                md:py-3
                rounded
                shadow-md
                hover:bg-gray-100
                hover:scale-105
                transition-all
                duration-300
              "
            >
              Apply Now
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CallToAction;