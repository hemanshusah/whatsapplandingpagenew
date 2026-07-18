import React from 'react';

export default function Section3() {
  return (
    <>
      <section className="pt-14 md:pt-16 lg:pt-[88px] xl:pt-[100px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
        <div data-ns-animate data-delay="0.1" className="2xl:max-w-[1440px] max-w-[1290px] mx-5 text-center xl:mx-auto rounded-4xl py-16 lg:py-28 -z-0 bg-secondary dark:bg-background-8 overflow-hidden relative">
          {/* background image  */}
          <div data-ns-animate data-delay="0.3" data-duration={2} data-spring data-direction="right" data-offset={50} className="absolute max-[400px]:-right-[32%] max-[400px]:-top-[20%] -top-[31%] -right-[40%] sm:-right-[20%] md:-right-[28%] lg:-right-[20%] xl:-right-[12%] max-w-[530px] rotate-90 md:rotate-[108deg] select-none pointer-events-none">
            <img src="./images/ns-img-508.png" alt="how-to-work" className="w-full h-full object-cover" />
          </div>
          {/* Gradient  */}
          <div className="absolute bg-(image:--color-gradient-5) blur-[85px] -rotate-[50deg] z-10 left-[28%] -top-[22%] w-[108px] h-[982px]" />
          <div className="absolute bg-(image:--color-gradient-5) blur-[85px] -rotate-45 z-10 right-[8%] -top-[22%] w-[108px] h-[982px]" />
          {/* Getting Started */}
          <span data-ns-animate data-delay="0.3" className="badge badge-blur mb-3.5 md:mb-5 text-ns-yellow">The Framework</span>
          <h2 data-ns-animate data-delay="0.4" className="text-white text-center font-normal mb-16 md:mb-[70px] max-[400px]:!max-w-[250px] max-[400px]:mx-auto max-md:max-w-[300px] max-md:mx-auto">
            System integration
            <br className="hidden md:block" />
            <span className="text-primary-500">engineered to be effortless.</span>
          </h2>
          {/* Content */}
          <div className="flex mx-auto max-md:flex-wrap max-md:items-center max-md:justify-center items-start md:items-start justify-start md:justify-center gap-y-10 gap-x-16 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20">
            <div className="text-left flex-1 px-4" data-ns-animate data-duration="0.5" data-delay="0.5">
              <span className="ns-shape-3 text-[52px] text-white" />
              <h3 className="text-heading-6 md:text-heading-5 font-normal mt-4 mb-2 text-white">
                Link Infrastructure
              </h3>
              <p className="text-tagline-1 text-accent/60 max-w-[375px]" style={{ textAlign: 'justify' }}>
                Select the tool that works best with your existing system and will enhance your results and scale
              </p>
            </div>
            <div className="text-left flex-1 px-4" data-ns-animate data-duration="0.5" data-delay="0.6">
              <span className="ns-shape-5 text-[52px] text-white" />
              <h3 className="text-heading-6 md:text-heading-5 font-normal mt-4 mb-2 text-white">
                Active Intelligence
              </h3>
              <p className="text-tagline-1 text-accent/60 max-w-[375px]" style={{ textAlign: 'justify' }}>
                Connect the suite with your systems to unlock your centralized growth dashboard. It brings your real challenges and clear solutions together onto a single, welcoming screen, giving your team total clarity without the hassle of bouncing between separate tools.
              </p>
            </div>
            <div className="text-left flex-1 px-4" data-ns-animate data-duration="0.5" data-delay="0.7">
              <span className="ns-shape-35 text-[52px] text-white" />
              <h3 className="text-heading-6 md:text-heading-5 font-normal mt-4 mb-2 text-white">
                Infinite Scale
              </h3>
              <p className="text-tagline-1 text-accent/60 max-w-[375px]" style={{ textAlign: 'justify' }}>
                Watch your core B2B communication run autonomously, unlocking market growth entirely free of traditional human bottlenecks.
              </p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}