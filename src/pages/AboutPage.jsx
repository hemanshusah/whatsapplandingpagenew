import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import TeamMemberCard from '../components/molecules/TeamMemberCard';

const teamMembers = [
  {
    name: "John Smith",
    role: "New York",
    image: "/images/ns-avatar-1.png",
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },
  {
    name: "Michael Chen",
    role: "San Francisco",
    image: "/images/ns-avatar-2.png",
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },
  {
    name: "Robert Wilson",
    role: "London",
    image: "/images/ns-avatar-3.png",
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },
  {
    name: "David Kim",
    role: "Seoul",
    image: "/images/ns-avatar-4.png",
    facebook: "#",
    instagram: "#",
    dribbble: "#",
    behance: "#",
  },
  {
    name: "Thomas Martinez",
    role: "Barcelona",
    image: "/images/ns-avatar-5.png",
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },
  {
    name: "James Anderson",
    role: "Sydney",
    image: "/images/ns-avatar-6.png",
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },
];

function AboutPage() {
  return (
    <MainLayout>
      {/* 1. Hero Section */}
      <section
        className="overflow-hidden pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]"
      >
        <div className="main-container space-y-14 md:space-y-[70px]">
          <div className="space-y-3 text-center">
            <span data-ns-animate data-delay="0.2" className="badge badge-cyan mb-5">
              Passion meets purpose
            </span>
            <h2
              data-ns-animate
              data-delay="0.3"
              className="xl:text-heading-1 mx-auto font-medium lg:max-w-[980px]"
            >
              Engineered for advancement. Crafted for potential.
            </h2>
            <p data-ns-animate data-delay="0.4" className="mx-auto lg:max-w-[904px]">
              At Nexsas, we create tools that simplify your work, scale with your
              growth, and bring clarity to complexity. From streamlining operations to
              unlocking insights, our platform is built to support your entire
              journey—from startup to enterprise.
            </p>
          </div>

          <div
            className="flex flex-col-reverse items-start justify-around gap-x-4 gap-y-7 md:flex-row md:items-center lg:items-end 2xl:justify-evenly"
          >
            <article
              aria-label="Feature supporting images"
              className="flex flex-row items-center space-y-[25px] max-md:justify-between max-md:gap-2 md:hidden md:flex-col lg:block"
            >
              <figure
                data-ns-animate
                data-delay="0.4"
                data-duration="2.8"
                data-spring
                data-direction="left"
                className="shadow-5 max-h-[250px] max-w-[254px] overflow-hidden rounded-2xl"
              >
                <img
                  src="/images/ns-img-362.svg"
                  className="shadow-5 block size-full object-cover dark:hidden"
                  alt="Sales performance visualization"
                  loading="lazy"
                />
                <img
                  src="/images/ns-img-dark-209.svg"
                  className="shadow-5 hidden size-full object-cover dark:block"
                  alt="Sales performance visualization"
                  loading="lazy"
                />
              </figure>

              <figure
                data-ns-animate
                data-delay="0.5"
                data-duration="2.2"
                data-spring
                className="shadow-2 max-h-[110px] max-w-[143px] overflow-hidden rounded-2xl"
              >
                <img
                  src="/images/ns-img-363.png"
                  className="block size-full object-cover dark:hidden"
                  alt="Sales Asset"
                />
                <img
                  src="/images/ns-img-364.png"
                  className="hidden size-full object-cover dark:block"
                  alt="Sales Asset"
                />
              </figure>
            </article>

            <figure
              data-ns-animate
              data-delay="0.5"
              data-direction="up"
              aria-label="Main feature visualization"
              className="max-h-[564px] max-w-[630px]"
            >
              <img
                src="/images/ns-img-365.png"
                alt="Main platform feature visualization"
                loading="lazy"
                className="size-full object-cover"
              />
            </figure>

            <article className="space-y-[37px] max-md:w-full">
              <figure
                data-ns-animate
                data-delay="0.5"
                data-spring
                data-duration="2.2"
              >
                <img
                  src="/images/ns-img-66.svg"
                  alt="Achievement badge"
                  loading="lazy"
                />
              </figure>

              <div
                data-ns-animate
                data-delay="0.4"
                data-direction="right"
                className="bg-secondary dark:bg-accent flex h-auto w-full flex-col items-start gap-1 rounded-2xl p-4 md:h-[91px] md:w-[148px]"
              >
                <h3
                  className="text-tagline-2 text-accent dark:text-secondary font-normal"
                >
                  Investment target
                </h3>
                <h3
                  className="text-heading-5 text-ns-green dark:text-secondary flex items-center justify-center gap-0.5 font-normal"
                >
                  <span
                    data-counter
                    data-number="76"
                    data-speed="1000"
                    data-interval="180"
                    data-rooms="2"
                    data-height-space="2.6"
                  >
                    76
                  </span>
                  %
                </h3>
              </div>

              <div
                data-ns-animate
                data-delay="0.6"
                data-direction="right"
                className="max-w-full min-w-full rounded-2xl bg-white p-6 md:max-w-[288px] md:min-w-[288px] dark:bg-black"
              >
                <div className="text-left">
                  <span className="text-tagline-2 text-secondary dark:text-accent font-normal">
                    Balance
                  </span>
                  <h3
                    className="mt-2 mb-[30px] flex items-center text-[40px] leading-[1.2] font-normal"
                  >
                    $
                    <span
                      data-counter
                      data-number="45324"
                      data-speed="1000"
                      data-interval="180"
                      data-rooms="5"
                      data-height-space="2.2"
                    >
                      45,324
                    </span>
                  </h3>
                </div>

                <div className="flex gap-3">
                  <div
                    className="bg-background-4 dark:bg-background-9 flex-1 space-y-2 rounded-xl p-4 text-left"
                  >
                    <div
                      className="text-tagline-2 text-secondary dark:text-accent flex items-center justify-start gap-2"
                    >
                      <span
                        className="bg-ns-red flex size-[18px] items-center justify-center rounded-full p-1"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="8"
                          height="9"
                          viewBox="0 0 8 9"
                          fill="none"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path
                            d="M7.8842 4.49692C7.81538 4.42054 7.72089 4.37564 7.62101 4.37185C7.51393 4.36976 7.41095 4.41514 7.33717 4.49692L4.39555 7.59633L4.39555 0.407818C4.39277 0.18381 4.2211 0.00292873 4.0085 0C3.79589 0.00292873 3.62422 0.18381 3.62144 0.407818L3.62144 7.59633L0.679823 4.49692C0.581182 4.39007 0.435935 4.34679 0.298794 4.38337C0.161654 4.41996 0.0534544 4.53085 0.0149541 4.67428C-0.0235462 4.81771 0.0135021 4.97189 0.112143 5.07873L3.72465 8.88503C3.87798 9.03832 4.11836 9.03832 4.27169 8.88503L7.8842 5.07873C7.95828 5.00206 8 4.89724 8 4.78783C8 4.67841 7.95828 4.57359 7.8842 4.49692Z"
                            fill="#1A1A1C"
                          />
                        </svg>
                      </span>
                      Income
                    </div>
                    <div
                      className="dark:text-accent flex items-center text-lg leading-normal font-medium"
                    >
                      $
                      <span
                        data-counter
                        data-number="48000"
                        data-speed="1000"
                        data-interval="180"
                        data-rooms="5"
                        data-height-space="2.5"
                      >
                        48,000
                      </span>
                    </div>
                  </div>

                  <div
                    className="bg-background-4 dark:bg-background-9 flex-1 space-y-2 rounded-xl p-4 text-left"
                  >
                    <div
                      className="text-tagline-2 text-secondary dark:text-accent flex items-center justify-start gap-2"
                    >
                      <span
                        className="bg-ns-green flex size-[18px] items-center justify-center rounded-full p-1"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="8"
                          height="9"
                          viewBox="0 0 8 9"
                          fill="none"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path
                            d="M7.8842 4.50308C7.81538 4.57946 7.72089 4.62436 7.62101 4.62815C7.51393 4.63024 7.41095 4.58486 7.33717 4.50308L4.39555 1.40367L4.39555 8.59218C4.39277 8.81619 4.2211 8.99707 4.0085 9C3.79589 8.99707 3.62422 8.81619 3.62144 8.59218L3.62144 1.40367L0.679823 4.50308C0.581182 4.60993 0.435935 4.65321 0.298794 4.61663C0.161654 4.58004 0.0534544 4.46915 0.0149541 4.32572C-0.0235462 4.18229 0.0135021 4.02811 0.112143 3.92127L3.72465 0.114967C3.87798 -0.0383222 4.11836 -0.0383222 4.27169 0.114967L7.8842 3.92127C7.95828 3.99794 8 4.10276 8 4.21217C8 4.32159 7.95828 4.42641 7.8842 4.50308Z"
                            fill="#1A1A1C"
                          />
                        </svg>
                      </span>
                      Expenses
                    </div>
                    <div
                      className="dark:text-accent flex items-center text-lg leading-normal font-medium"
                    >
                      $
                      <span
                        data-counter
                        data-number="2321"
                        data-speed="1000"
                        data-interval="180"
                        data-rooms="5"
                        data-height-space="2.5"
                      >
                        2,321
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Mission Section */}
      <section className="pb-20 pt-14 md:pb-28 md:pt-16 lg:pb-44 lg:pt-[88px] xl:pb-[200px] xl:pt-[100px]">
        <div className="main-container">
          <div className="grid grid-cols-12 gap-y-14 xl:gap-x-28 items-center">
            <div className="col-span-12 lg:col-span-6 mx-4 xl:mx-0">
              <div className="space-y-3">
                <span data-ns-animate data-delay="0.1" className="badge badge-cyan mb-5">
                  Our Mission
                </span>
                <h2 data-ns-animate data-delay="0.2">
                  Empowering teams to collaborate and thrive with intelligent
                </h2>
                <p data-ns-animate data-delay="0.4">
                  In today’s fast-paced, digitally connected world, successful teams rely on more than
                  just talent—they thrive on intelligent collaboration.
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 relative mx-4 xl:mx-0">
              <figure
                data-ns-animate
                data-delay="0.5"
                data-spring
                data-duration="2.5"
                className="absolute max-w-[360px] z-20 overflow-hidden left-1/2 -translate-x-1/2 top-[78%] rounded-[12px]"
              >
                <img
                  src="/images/ns-img-366.png"
                  alt="business growth card"
                  className="h-full w-full block dark:hidden"
                />
                <img
                  src="/images/ns-img-dark-210.png"
                  alt="business growth card"
                  className="h-full w-full hidden dark:block"
                />
              </figure>

              <div
                data-ns-animate
                data-delay="0.6"
                className="p-[26px] backdrop-blur-[20px] bg-white/60 dark:bg-background-8 shadow-2 min-h-[380px] rounded-[20px] h-full overflow-hidden relative z-10 flex items-center justify-center"
              >
                <figure
                  data-ns-animate
                  data-delay="0.7"
                  className="absolute select-none pointer-events-none max-[376px]:bottom-[-45%] bottom-[-54%] md:bottom-[-112%] lg:bottom-[-80%] right-[-33%] md:right-[-30%] xl:bottom-[-90%] xl:right-[-32%] max-w-[500px] md:max-w-[700px] w-full -z-10 rotate-180"
                >
                  <img
                    src="/images/ns-img-496.png"
                    alt="hero author bg"
                    className="size-full object-cover"
                  />
                </figure>

                <div className="text-center -mt-20">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="flex -space-x-3.5 group">
                      <figure
                        className="inline-block size-11 rounded-full ring-3 ring-white bg-linear-[156deg,_#FFF_32.92%,_#A585FF_91%] overflow-hidden relative"
                      >
                        <img src="/images/ns-avatar-1.png" alt="avatar" className="max-w-full" />
                        <img
                          src="/images/ns-author-avatar-bg.png"
                          alt="avatar"
                          className="absolute top-0 left-0 -z-10"
                        />
                      </figure>
                      <figure
                        className="inline-block size-11 rounded-full ring-3 ring-white bg-linear-[156deg,_#FFF_32.92%,_#A585FF_91%] overflow-hidden relative"
                      >
                        <img src="/images/ns-avatar-2.png" alt="avatar" className="max-w-full" />
                        <img
                          src="/images/ns-author-avatar-bg.png"
                          alt="avatar"
                          className="absolute top-0 left-0 -z-10"
                        />
                      </figure>
                      <figure
                        className="inline-block size-11 rounded-full ring-3 ring-white bg-linear-[156deg,_#FFF_32.92%,_#A585FF_91%] overflow-hidden relative"
                      >
                        <img src="/images/ns-avatar-3.png" alt="avatar" className="max-w-full" />
                        <img
                          src="/images/ns-author-avatar-bg.png"
                          alt="avatar"
                          className="absolute top-0 left-0 -z-10"
                        />
                      </figure>
                      <div
                        className="inline-flex overflow-hidden items-center justify-center size-12 rounded-full ring-3 ring-white text-secondary/80 bg-ns-yellow text-tagline-3 font-medium relative z-10"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 group-hover:-translate-y-12 group-hover:translate-x-8 transition-all duration-500"
                        >
                          <path
                            d="M6 18L18 6"
                            stroke="#1A1A1C"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <path
                            d="M8.25 6H18V15.75"
                            stroke="#1A1A1C"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                        
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="absolute translate-y-6 -translate-x-12 transition-all duration-500 group-hover:-translate-x-[1px] group-hover:-translate-y-[2%]"
                        >
                          <path
                            d="M6 18L18 6"
                            stroke="#1A1A1C"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <path
                            d="M8.25 6H18V15.75"
                            stroke="#1A1A1C"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <h6 className="mb-1 text-secondary dark:text-accent text-xl font-normal leading-[1.5]">
                    20k+ global investment
                  </h6>
                  <p className="text-secondary/60 dark:text-accent/60 font-normal">
                    Get Global Investment policy in the year
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision Section */}
      <section
        className="pb-14 pt-14 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px]"
      >
        <div className="main-container space-y-16 md:space-y-[100px]">
          <div className="space-y-3 text-center">
            <span data-ns-animate data-delay="0.2" className="badge badge-cyan mb-5">
              Our vision
            </span>
            <h2 data-ns-animate data-delay="0.3">Motivated by Intent, steered by insight</h2>
            <p data-ns-animate data-delay="0.4" className="mx-auto lg:max-w-[904px]">
              We envision a future where organizations work smarter, not harder. By providing
              cutting-edge tools and actionable data, we help businesses anticipate challenges, capture
              opportunities, and design workflows that put people first.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Stats Section */}
      <section className="pb-14 pt-14 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px]">
        <div className="main-container">
          <div className="grid grid-cols-12 md:gap-x-8 gap-y-10 items-center">
            <div className="col-span-12 md:col-span-4 text-center md:text-left space-y-4">
              <span data-ns-animate data-delay="0.1" className="badge badge-cyan">
                Stats
              </span>
              <h2 data-ns-animate data-delay="0.2">Our milestones in numbers</h2>
            </div>
            
            <div className="col-span-12 md:col-span-8 grid grid-cols-12 gap-6 sm:gap-8">
              <div
                data-ns-animate
                data-delay="0.3"
                className="col-span-12 sm:col-span-6 bg-background-3 dark:bg-background-9 rounded-[20px] p-6 lg:p-8 space-y-4 text-left"
              >
                <h3 className="text-tagline-2 text-secondary dark:text-accent font-normal">Active Users</h3>
                <h4 className="text-[40px] lg:text-[52px] font-normal leading-[1.2]">
                  <span
                    data-counter
                    data-number="150"
                    data-speed="1200"
                    data-interval="200"
                    data-rooms="3"
                    data-height-space="3.2"
                  >
                    150
                  </span>
                  k+
                </h4>
              </div>
              <div
                data-ns-animate
                data-delay="0.4"
                className="col-span-12 sm:col-span-6 bg-background-3 dark:bg-background-9 rounded-[20px] p-6 lg:p-8 space-y-4 text-left"
              >
                <h3 className="text-tagline-2 text-secondary dark:text-accent font-normal">Global Offices</h3>
                <h4 className="text-[40px] lg:text-[52px] font-normal leading-[1.2]">
                  <span
                    data-counter
                    data-number="12"
                    data-speed="1000"
                    data-interval="150"
                    data-rooms="2"
                    data-height-space="3.2"
                  >
                    12
                  </span>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Grid Section */}
      <section className="xl:py-[160px] lg:py-[90px] md:py-20 py-16">
        <div className="main-container md:space-y-[70px] space-y-10">
          <div className="text-center space-y-5">
            <span data-ns-animate data-delay="0.1" className="badge badge-cyan">
              Our team
            </span>
            <div className="max-w-[620px] mx-auto space-y-3">
              <h2 data-ns-animate data-delay="0.2">
                Our innovative, dynamic and talented team
              </h2>
              <p data-ns-animate data-delay="0.3">
                Our innovative, dynamic, and talented team is the driving force behind
                our success. Each member brings a unique blend of expertise.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-12 md:gap-8 sm:gap-5 gap-y-4">
            {teamMembers.map((member, idx) => (
              <TeamMemberCard key={idx} {...member} data-ns-animate data-delay={`0.${4 + idx}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Map Section */}
      <section
        className="pb-14 pt-14 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px]"
      >
        <div className="main-container">
          <div
            data-ns-animate
            data-delay="0.1"
            className="rounded-[20px] bg-white dark:bg-background-6 p-2.5"
          >
            <div id="map" className="w-full min-h-[300px] overflow-hidden rounded-2xl lg:min-h-[566px]"></div>
          </div>
        </div>
      </section>

      {/* 7. Call To Action Section */}
      <section className="pt-14 md:pt-16 lg:pt-[88px] xl:pt-[100px]">
        <div
          data-ns-animate
          data-delay="0.1"
          className="2xl:max-w-[1440px] xl:max-w-[1240px] lg:max-w-[980px] md:max-w-[700px] sm:max-w-[600px] min-[475px]:max-w-[450px] min-[425px]:max-w-[350px] max-w-[320px] z-10 mx-auto lg:p-[100px] sm:p-20 min-[475px]:p-14 py-12 px-6 bg-secondary dark:bg-background-6 sm:rounded-[32px] rounded-[20px] relative overflow-hidden"
        >
          <div
            data-ns-animate
            data-delay="0.1"
            data-direction="left"
            data-offset="200"
            className="absolute -z-10 sm:-top-[35%] -top-[100%] -left-[7%] size-[850px] rotate-[275deg] pointer-events-none select-none"
          >
            <img
              src="/images/ns-img-499.png"
              alt="cta-bg"
              className="w-[50%] sm:w-full"
            />
          </div>
          <div className="text-center space-y-5 sm:mb-14 mb-10">
            <span
              data-ns-animate
              data-delay="0.1"
              className="badge badge-blur text-ns-yellow"
            >
              Get started
            </span>
            <div className="space-y-3">
              <h2 data-ns-animate data-delay="0.2" className="text-white font-normal">
                Get started with industry-leading cyber security
              </h2>
              <p data-ns-animate data-delay="0.3" className="text-accent/60">
                No hidden fees. no steep learning curves. Just a platform built for your growth.
              </p>
            </div>
          </div>
          <div>
            <form
              data-ns-animate
              data-delay="0.4"
              className="md:max-w-[585px] max-w-[400px] mx-auto flex items-center md:flex-row flex-col md:gap-3 gap-y-5"
            >
              <fieldset className="md:max-w-[371px] w-full">
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="h-12 rounded-full px-[18px] py-3 bg-accent/10 border border-accent/20 shadow-1 ring-[0.7px] ring-accent/20 focus:ring-1 focus:ring-primary-600 placeholder:text-accent/60 block w-full outline-none text-white placeholder:font-normal font-normal"
                />
              </fieldset>
              <div
                className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
              >
                <a
                  href=""
                  className="btn-lg-v2 btn-primary-v2 !border-0 group-hover/btn-v2:btn-v2-white mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
                >
                  <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                    Get started
                  </span>

                  <div className="relative size-6 overflow-hidden">
                    <span
                      className="btn-v2-icon absolute inset-0 size-6 -translate-x-6 transition-all duration-300 ease-in-out group-hover/btn-v2:translate-x-1"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path d="M11 5H13V7H11V5Z" />
                        <path d="M5 5H7V7H5V5Z" />
                        <path d="M14 8H16V10H14V8Z" />
                        <path d="M8 8H10V10H8V8Z" />
                        <path d="M17 11H19V13H17V11Z" />
                        <path d="M11 11H13V13H11V11Z" />
                        <path d="M14 14H16V16H14V14Z" />
                        <path d="M8 14H10V16H8V14Z" />
                        <path d="M11 17H13V19H11V17Z" />
                        <path d="M5 17H7V19H5V17Z" />
                      </svg>
                    </span>

                    <span
                      className="btn-v2-icon absolute size-6 -translate-x-2 transition-all duration-300 ease-in-out group-hover/btn-v2:translate-x-6"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path d="M11 5H13V7H11V5Z" />
                        <path d="M5 5H7V7H5V5Z" />
                        <path d="M14 8H16V10H14V8Z" />
                        <path d="M8 8H10V10H8V8Z" />
                        <path d="M17 11H19V13H17V11Z" />
                        <path d="M11 11H13V13H11V11Z" />
                        <path d="M14 14H16V16H14V14Z" />
                        <path d="M8 14H10V16H8V14Z" />
                        <path d="M11 17H13V19H11V17Z" />
                        <path d="M5 17H7V19H5V17Z" />
                      </svg>
                    </span>
                  </div>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default AboutPage;
