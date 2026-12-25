
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="flex min-h-screen w-full bg-[#080808] text-white">

      {/* FORM SECTION */}
      <section className="relative flex min-h-screen w-full items-center justify-center px-6 py-12 md:w-1/2 lg:px-16 xl:px-24">

        {/* Brand */}
        <a
          href="/"
          className="absolute left-8 top-8 text-2xl font-semibold tracking-tight lg:left-12 lg:top-10"
        >
          Sky<span className="text-blue-400">-lane</span>
        </a>

        {/* Form Content */}
        <div className="w-full max-w-[440px] pt-16">
          {children}
        </div>

        {/* Bottom Text */}
        <p className="absolute bottom-7 text-center text-[10px] tracking-[0.2em] text-white/30">
          © {new Date().getFullYear()} SKY-LANE. ALL RIGHTS RESERVED.
        </p>

      </section>


      {/* TRAVEL VISUAL SECTION */}
      <section className="relative hidden min-h-screen w-1/2 overflow-hidden bg-[#101722] md:flex">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=90')",
          }}
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/40 to-transparent" />


        {/* Travel Content */}
        <div className="relative z-10 flex w-full flex-col justify-between p-10 lg:p-16 xl:p-20">

          {/* Top Label */}
          <div>
            <p className="text-[10px] font-medium tracking-[0.4em] text-blue-300">
              THE ART OF TRAVEL
            </p>
          </div>


          {/* Main Text */}
          <div className="mb-10 max-w-xl">

            <p className="mb-6 text-xs tracking-[0.3em] text-white/60">
              DISCOVER A DIFFERENT WAY TO FLY
            </p>

            <h1 className="font-[family-name:var(--font-outfit)] text-5xl font-light leading-[1.1] tracking-tight lg:text-6xl xl:text-7xl">
              The world,
              <span className="block italic text-white/60">
                within reach.
              </span>
            </h1>

            <p className="mt-7 max-w-sm text-sm font-light leading-7 text-white/65">
              Thoughtfully curated journeys. Intelligent flight discovery.
              A more effortless way to experience the world.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <div className="h-px w-12 bg-blue-400" />
              <span className="text-[10px] tracking-[0.3em] text-white/70">
                TRAVEL, REIMAGINED.
              </span>
            </div>

          </div>


          {/* Bottom Details */}
          <div className="flex items-center justify-between border-t border-white/20 pt-6">

            <p className="text-[10px] tracking-[0.2em] text-white/50">
              INTELLIGENCE MEETS ELEGANCE
            </p>

            <p className="text-[10px] tracking-[0.2em] text-white/50">
              SKY-LANE
            </p>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Layout;
