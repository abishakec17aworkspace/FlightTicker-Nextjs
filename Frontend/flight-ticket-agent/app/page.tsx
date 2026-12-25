
import React from "react";

const destinations = [
  {
    name: "Dubai",
    country: "United Arab Emirates",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
    label: "01 / THE DESERT ICON",
  },
  {
    name: "Paris",
    country: "France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    label: "02 / THE CITY OF LIGHT",
  },
  {
    name: "Singapore",
    country: "Singapore",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=85",
    label: "03 / MODERN ELEGANCE",
  },
  {
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
    label: "04 / ISLAND ESCAPE",
  },
];

const workflow = [
  {
    number: "01",
    title: "Share your vision",
    description: "Tell us where, when, and how you wish to travel.",
  },
  {
    number: "02",
    title: "Let AI curate",
    description: "Your preferences become a personalised travel search.",
  },
  {
    number: "03",
    title: "Discover your flight",
    description: "Explore carefully matched routes and fares.",
  },
  {
    number: "04",
    title: "Travel beautifully",
    description: "Choose your flight and complete your booking.",
  },
];

const Page = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080808] text-white">

      {/* TOPBAR */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.08] bg-black/50 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-[1450px] items-center justify-between px-6 md:px-12 lg:px-20">

          <a href="#home" className="text-2xl font-semibold tracking-tight">
            Sky<span className="text-blue-400">-lane</span>
            <span className="ml-2 text-[9px] font-normal tracking-[0.3em] text-white/45">
              PRIVATE TRAVEL
            </span>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            <a
              href="#home"
              className="text-xs tracking-widest text-white/70 transition hover:text-white"
            >
              HOME
            </a>

            <a
              href="#destinations"
              className="text-xs tracking-widest text-white/70 transition hover:text-white"
            >
              DESTINATIONS
            </a>

            <a
              href="#workflow"
              className="text-xs tracking-widest text-white/70 transition hover:text-white"
            >
              OUR APPROACH
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="/login"
              className="text-sm text-white/75 transition hover:text-white"
            >
              Login
            </a>

            <a
              href="/signup"
              className="border border-white/30 px-5 py-2.5 text-xs tracking-wider transition hover:border-blue-400 hover:bg-blue-500 hover:text-white"
            >
              GET STARTED
            </a>
          </div>

        </nav>
      </header>


      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen w-full items-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/videos/er.jpg')",
        }}
      >

        {/* BACKGROUND OVERLAYS */}
        <div className="absolute inset-0 bg-black/20" />

        {/* <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" /> */}

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#080808]" />


        {/* HERO CONTENT - LEFT ALIGNED */}
        <div className="relative z-10 w-full px-6 pt-28 pb-16 md:px-12 lg:px-20">

          <div className="md:max-w-[200px] max-w-[650px]">

            <p className="mb-7 text-[10px] font-medium tracking-[0.35em] text-black">
              THE NEW STANDARD IN AIR TRAVEL
            </p>

            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-medium leading-[1.08] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[82px]">
              The Art of
              <span className="mt-2 block font-light italic text-black/70">
                Effortless Travel.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-sm font-light leading-7 tracking-wide text-black md:text-base">
              Exceptional journeys, thoughtfully curated by AI.
            </p>

            <div className="mt-9 flex  flex-row items-center gap-7">

              <a
                href="#destinations"
                className="group inline-flex items-center gap-5 border border-white/60 px-7 py-4 text-[10px] tracking-[0.2em] transition duration-300 hover:border-blue-400 hover:bg-blue-500"
              >
                DISCOVER MORE

                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#workflow"
                className="text-[10px] tracking-[0.2em] text-white/65 transition hover:text-white"
              >
                OUR APPROACH
              </a>

            </div>

          </div>


          {/* HERO HIGHLIGHTS */}
          <div className="flex max-w-[650px] flex-wrap items-center gap-x-14 gap-y-7 border-t  border-white/20 pt-7 sm:mt-24">

            <div>
              <p className="text-[9px] tracking-[0.25em] text-white/40">
                INTELLIGENCE
              </p>

              <p className="mt-2 text-sm font-light text-white">
                AI Curated
              </p>
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-white/40">
                EXPERIENCE
              </p>

              <p className="mt-2 text-sm font-light text-white">
                Seamless
              </p>
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-white/40">
                DISCOVERY
              </p>

              <p className="mt-2 text-sm font-light text-white">
                Personalised
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* DESTINATIONS */}
      <section
        id="destinations"
        className="bg-[#080808] px-6 py-28 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-[1450px]">

          <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <p className="text-[10px] tracking-[0.35em] text-blue-400">
                THE WORLD, SELECTED
              </p>

              <h2 className="mt-5 text-4xl font-light tracking-tight md:text-5xl">
                Extraordinary{" "}
                <span className="italic text-white/45">
                  places.
                </span>
              </h2>
            </div>

            <p className="max-w-xs text-sm font-light leading-6 text-white/45">
              A collection of destinations worth discovering.
            </p>

          </div>


          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="group relative h-[420px] overflow-hidden bg-[#111]"
              >

                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6">

                  <p className="text-[9px] tracking-[0.25em] text-blue-300">
                    {destination.label}
                  </p>

                  <h3 className="mt-3 text-3xl font-light tracking-wide">
                    {destination.name}
                  </h3>

                  <p className="mt-1 text-xs tracking-wider text-white/55">
                    {destination.country}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/25 pt-4">

                    <span className="text-[10px] tracking-[0.2em] text-white/70">
                      EXPLORE DESTINATION
                    </span>

                    <span className="text-xl transition-transform group-hover:translate-x-1">
                      →
                    </span>

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      
      {/* HOW IT WORKS */}
      <section
        id="workflow"
        className="relative overflow-hidden border-y border-white/[0.07] bg-[#090B10] px-6 py-28 md:px-12 lg:px-20"
      >
        {/* Background Effects */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-500/[0.05] blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-[1450px]">

          {/* Section Heading */}
          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-blue-400" />
                <p className="text-[10px] font-medium tracking-[0.35em] text-blue-300">
                  A MORE INTELLIGENT WAY TO TRAVEL
                </p>
              </div>

              <h2 className="font-[family-name:var(--font-outfit)] text-4xl font-light leading-[1.12] tracking-tight text-white md:text-6xl">
                Considered at
                <span className="block italic text-white/45">
                  every step.
                </span>
              </h2>
            </div>

            <div className="max-w-sm lg:pb-2">
              <p className="text-sm font-light leading-7 text-white/45">
                From your first idea to your final destination.
                Every detail is designed to make discovering your next
                journey simpler and more seamless.
              </p>
            </div>

          </div>


          {/* PROCESS CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {workflow.map((step, index) => (
              <article
                key={step.number}
                className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151A24] via-[#10141C] to-[#0B0E14] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/30 hover:shadow-[0_20px_60px_rgba(30,100,200,0.09)]"
              >

                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-400/[0.06] blur-[65px] transition duration-700 group-hover:bg-blue-400/[0.13]" />

                {/* Top Row */}
                <div className="relative flex items-center justify-between">

                  <span className="font-[family-name:var(--font-outfit)] text-4xl font-light tracking-tight text-white/15 transition-colors duration-500 group-hover:text-blue-300/60">
                    {step.number}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-sm text-white/40 transition-all duration-500 group-hover:border-blue-400/30 group-hover:bg-blue-400/10 group-hover:text-blue-300">
                    ↗
                  </span>

                </div>


                {/* Divider */}
                <div className="relative my-9 h-px w-full bg-white/[0.08]">
                  <div className="absolute left-0 top-0 h-px w-8 bg-blue-400 transition-all duration-500 group-hover:w-20" />
                </div>


                {/* Content */}
                <div className="relative">
                  <p className="mb-3 text-[9px] font-medium tracking-[0.25em] text-blue-300/70">
                    {index === 0
                      ? "YOUR PREFERENCES"
                      : index === 1
                      ? "INTELLIGENT PLANNING"
                      : index === 2
                      ? "FLIGHT DISCOVERY"
                      : "YOUR NEXT JOURNEY"}
                  </p>

                  <h3 className="text-xl font-medium tracking-tight text-white transition-colors group-hover:text-blue-100">
                    {step.title}
                  </h3>

                  <p className="mt-3 max-w-[250px] text-[13px] font-light leading-6 text-white/40">
                    {step.description}
                  </p>
                </div>


                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-blue-400/40 via-blue-400/10 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100" />

              </article>
            ))}

          </div>


          {/* Bottom Statement */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center">

            <p className="text-[10px] tracking-[0.2em] text-white/35">
              FOUR STEPS. ONE SEAMLESS EXPERIENCE.
            </p>

            <p className="text-[10px] tracking-[0.2em] text-blue-300/70">
              INTELLIGENCE MEETS ELEGANCE.
            </p>

          </div>

        </div>
      </section>



      {/* FOOTER */}
      <footer className="bg-[#050505] px-6 py-14 md:px-12 lg:px-20">

        <div className="mx-auto max-w-[1450px]">

          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row">

            <div>
              <a href="#home" className="text-2xl font-semibold tracking-tight">
                Sky<span className="text-blue-400">-lane</span>
              </a>

              <p className="mt-4 text-xs tracking-widest text-white/40">
                TRAVEL, REIMAGINED.
              </p>
            </div>


            <div className="flex flex-wrap gap-8">

              <a
                href="#home"
                className="text-xs text-white/50 transition hover:text-white"
              >
                Home
              </a>

              <a
                href="#destinations"
                className="text-xs text-white/50 transition hover:text-white"
              >
                Destinations
              </a>

              <a
                href="#workflow"
                className="text-xs text-white/50 transition hover:text-white"
              >
                Our Approach
              </a>

              <a
                href="/login"
                className="text-xs text-white/50 transition hover:text-white"
              >
                Login
              </a>

            </div>

          </div>


          <div className="flex flex-col justify-between gap-4 pt-7 sm:flex-row">

            <p className="text-[10px] tracking-wider text-white/30">
              © {new Date().getFullYear()} SKY-LANE. ALL RIGHTS RESERVED.
            </p>

            <p className="text-[10px] tracking-wider text-white/30">
              INTELLIGENCE MEETS ELEGANCE.
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
};

export default Page;
