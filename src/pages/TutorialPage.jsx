import React from 'react';
import MainLayout from '../components/layout/MainLayout';

function TutorialPage() {
  return (
    <MainLayout>
      <section className="pt-32 pb-[100px] sm:pt-36 md:pt-42 md:pb-[200px] xl:pt-[180px]">
  <div className="main-container">
    <div className="flex flex-col items-center gap-y-14 lg:flex-row lg:gap-[100px]">
      <div
        className="mx-auto max-w-[540px] flex-1 space-y-14 text-center lg:mx-0 lg:max-w-full lg:text-left"
      >
        <div className="space-y-3">
          <h2 data-ns-animate data-delay="0.1">
            Built for your business. Adapted to your workflow.
          </h2>
          <p data-ns-animate data-delay="0.2">
            Nexsas is designed to serve a wide range of teams and industries.
            Whether you’re managing data, scaling operations, optimizing
            finances, or streamlining customer experiences—Nexsas is the
            platform that grows with you.
          </p>
        </div>

        <div data-ns-animate data-delay="0.3" data-instant>
          <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./services.html"
    className="btn-xl-v2 btn-primary-v2 group-hover/btn-v2:btn-secondary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Explore the platform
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

        </div>
      </div>
      <div className="flex-1">
        <figure
          data-ns-animate
          data-delay="0.3"
          className="w-full max-w-[596px] overflow-hidden rounded-[20px] opacity-0"
        >
          <img
            src="./images/ns-img-385.png"
            className="h-full w-full object-cover"
            alt="learn banner"
          />
        </figure>
      </div>
    </div>
  </div>
</section>

      
<section
  data-ns-animate
  data-delay="0.1"
  className="bg-background-2 py-14 md:py-[100px]"
>
  <div className="main-container">
    
    <div
      role="tablist"
      data-tab-bar
      className="border-stroke-2 relative hidden items-center justify-center border-b lg:flex"
    >
      
      <div
        data-active-tab-bar
        className="bg-primary-500 absolute bottom-[-0.8px] z-[1] h-[2px] transition-all duration-500 ease-in-out"
      ></div>

      
      <button
        data-tab-button
        className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
      >
        <span className="text-tagline-1 font-medium">All</span>
      </button>

      
      <button
        data-tab-button
        className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
      >
        <span className="text-tagline-1 font-medium">Finance</span>
      </button>

      
      <button
        data-tab-button
        className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
      >
        <span className="text-tagline-1 font-medium">Crypto</span>
      </button>

      
      <button
        data-tab-button
        className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
      >
        <span className="text-tagline-1 font-medium">AI Software</span>
      </button>

      
      <button
        data-tab-button
        className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
      >
        <span className="text-tagline-1 font-medium">Investment</span>
      </button>

      
      <button
        data-tab-button
        className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
      >
        <span className="text-tagline-1 font-medium">Design</span>
      </button>
    </div>

    
    <div className="grid grid-cols-12 items-center justify-center gap-4 lg:hidden">
      <button
        data-mobile-tab-button
        className="text-tagline-2 text-secondary/60 border-stroke-2 data-[mobile-active='true']:bg-primary-500 data-[mobile-active='true']:border-primary-600 col-span-4 cursor-pointer rounded-md border bg-white px-3.5 py-2 font-medium transition-all data-[mobile-active='true']:scale-105 data-[mobile-active='true']:text-white md:col-span-2"
      >
        All
      </button>
      <button
        data-mobile-tab-button
        className="text-tagline-2 text-secondary/60 border-stroke-2 data-[mobile-active='true']:bg-primary-500 data-[mobile-active='true']:border-primary-600 col-span-4 cursor-pointer rounded-md border bg-white px-3.5 py-2 font-medium transition-all data-[mobile-active='true']:scale-105 data-[mobile-active='true']:text-white md:col-span-2"
      >
        Finance
      </button>
      <button
        data-mobile-tab-button
        className="text-tagline-2 text-secondary/60 border-stroke-2 data-[mobile-active='true']:bg-primary-500 data-[mobile-active='true']:border-primary-600 col-span-4 cursor-pointer rounded-md border bg-white px-3.5 py-2 font-medium transition-all data-[mobile-active='true']:scale-105 data-[mobile-active='true']:text-white md:col-span-2"
      >
        Crypto
      </button>
      <button
        data-mobile-tab-button
        className="text-tagline-2 text-secondary/60 border-stroke-2 data-[mobile-active='true']:bg-primary-500 data-[mobile-active='true']:border-primary-600 col-span-4 cursor-pointer rounded-md border bg-white px-3.5 py-2 font-medium text-nowrap transition-all data-[mobile-active='true']:scale-105 data-[mobile-active='true']:text-white md:col-span-2"
      >
        AI Software
      </button>
      <button
        data-mobile-tab-button
        className="text-tagline-2 text-secondary/60 border-stroke-2 data-[mobile-active='true']:bg-primary-500 data-[mobile-active='true']:border-primary-600 col-span-4 cursor-pointer rounded-md border bg-white px-3.5 py-2 font-medium transition-all data-[mobile-active='true']:scale-105 data-[mobile-active='true']:text-white md:col-span-2"
      >
        Investment
      </button>
      <button
        data-mobile-tab-button
        className="text-tagline-2 text-secondary/60 border-stroke-2 data-[mobile-active='true']:bg-primary-500 data-[mobile-active='true']:border-primary-600 col-span-4 cursor-pointer rounded-md border bg-white px-3.5 py-2 font-medium transition-all data-[mobile-active='true']:scale-105 data-[mobile-active='true']:text-white md:col-span-2"
      >
        Design
      </button>
    </div>

    <div className="mt-20 grid grid-cols-12 gap-y-6 sm:gap-5 md:gap-8">
      
      <div
        data-filter-item
        data-filter-category="finance"
        className="col-span-12 sm:col-span-6 lg:col-span-4"
      >
        <article
          className="border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-white md:mx-0 md:max-w-full"
        >
          <figure>
            <img
              src="./images/ns-img-428.png"
              alt="Abstract blurred for Crypto product tour"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </figure>
          <div className="space-y-6 p-6">
            <div className="flex items-center gap-3.5 xl:gap-6">
              <span className="badge badge-green">Finance</span>
              <span className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="20"
                  viewBox="0 0 21 20"
                  fill="none"
                >
                  <path
                    d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                    className="stroke-secondary"
                    strokeMiterlimit="10"
                  />
                  <path
                    d="M10.5 5.625V10H14.875"
                    className="stroke-secondary"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                >
                  25 Hours
                </span>
              </span>
              <span className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="20"
                  viewBox="0 0 21 20"
                  fill="none"
                >
                  <path
                    d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
                    className="stroke-secondary"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.25 16.875V17.5H15.5"
                    className="stroke-secondary"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                >
                  25 Hours
                </span>
              </span>
            </div>
            <div className="space-y-2">
              <p className="xl:text-heading-5 text-heading-6 text-secondary">
                Getting started guide
              </p>
              <p className="line-clamp-2">
                A step-by-step walkthrough of how to set up your workspace and
                get your first results.
              </p>
            </div>

            <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog-details.html"
    className="btn-md-v2 btn-v2-white group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

          </div>
        </article>
      </div>

      
      <div
        data-filter-item
        data-filter-category="crypto"
        className="col-span-12 sm:col-span-6 lg:col-span-4"
      >
        <div>
          <article
            className="border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-white md:mx-0 md:max-w-full"
          >
            <figure>
              <img
                src="./images/ns-img-459.png"
                alt="Abstract blurred for Crypto product tour"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="space-y-6 p-6">
              <div className="flex items-center gap-3.5 xl:gap-6">
                <span className="badge badge-green">Crypto</span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                      className="stroke-secondary"
                      strokeMiterlimit="10"
                    />
                    <path
                      d="M10.5 5.625V10H14.875"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.25 16.875V17.5H15.5"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
              </div>
              <div className="space-y-2">
                <p className="xl:text-heading-5 text-heading-6 text-secondary">
                  Product tour
                </p>
                <p className="line-clamp-2">
                  A visual overview of everything you can do inside Nexsas.
                </p>
              </div>
              <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog-details.html"
    className="btn-md-v2 btn-v2-white group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

            </div>
          </article>
        </div>
      </div>

      
      <div
        data-filter-item
        data-filter-category="finance"
        className="col-span-12 sm:col-span-6 lg:col-span-4"
      >
        <div>
          <article
            className="border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-white md:mx-0 md:max-w-full"
          >
            <figure>
              <img
                src="./images/ns-img-460.png"
                alt="Modern office with colorful dashboard lines for Finance dashboard"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="space-y-6 p-6">
              <div className="flex items-center gap-3.5 xl:gap-6">
                <span className="badge badge-green">Finance</span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                      className="stroke-secondary"
                      strokeMiterlimit="10"
                    />
                    <path
                      d="M10.5 5.625V10H14.875"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.25 16.875V17.5H15.5"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
              </div>
              <div className="space-y-2">
                <p className="xl:text-heading-5 text-heading-6 text-secondary">
                  Setting up your dashboard
                </p>
                <p className="line-clamp-2">
                  Customize your experience and create a system that works for
                  you.
                </p>
              </div>
              <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog-details.html"
    className="btn-md-v2 btn-v2-white group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

            </div>
          </article>
        </div>
      </div>

      
      <div
        data-filter-item
        data-filter-category="design"
        className="col-span-12 sm:col-span-6 lg:col-span-4"
      >
        <div>
          <article
            className="border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-white md:mx-0 md:max-w-full"
          >
            <figure>
              <img
                src="./images/ns-img-461.png"
                alt="Abstract red and pink blurred for Design guide"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="space-y-6 p-6">
              <div className="flex items-center gap-3.5 xl:gap-6">
                <span className="badge badge-green">Design</span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                      className="stroke-secondary"
                      strokeMiterlimit="10"
                    />
                    <path
                      d="M10.5 5.625V10H14.875"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.25 16.875V17.5H15.5"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
              </div>
              <div className="space-y-2">
                <p className="xl:text-heading-5 text-heading-6 text-secondary">
                  Getting started guide
                </p>
                <p className="line-clamp-2">
                  A step-by-step walkthrough of how to set up your workspace and
                  get your first results.
                </p>
              </div>
              <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog-details.html"
    className="btn-md-v2 btn-v2-white group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

            </div>
          </article>
        </div>
      </div>

      
      <div
        data-filter-item
        data-filter-category="ai software"
        className="col-span-12 sm:col-span-6 lg:col-span-4"
      >
        <div>
          <article
            className="border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-white md:mx-0 md:max-w-full"
          >
            <figure>
              <img
                src="./images/ns-img-462.png"
                alt="Abstract green and orange blurred for AI software product tour"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="space-y-6 p-6">
              <div className="flex items-center gap-3.5 xl:gap-6">
                <span className="badge badge-green">AI software</span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                      className="stroke-secondary"
                      strokeMiterlimit="10"
                    />
                    <path
                      d="M10.5 5.625V10H14.875"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.25 16.875V17.5H15.5"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
              </div>
              <div className="space-y-2">
                <p className="xl:text-heading-5 text-heading-6 text-secondary">
                  Product tour
                </p>
                <p className="line-clamp-2">
                  A visual overview of everything you can do inside Nexsas.
                </p>
              </div>
              <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog-details.html"
    className="btn-md-v2 btn-v2-white group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

            </div>
          </article>
        </div>
      </div>

      
      <div
        data-filter-item
        data-filter-category="investment"
        className="col-span-12 sm:col-span-6 lg:col-span-4"
      >
        <div>
          <article
            className="blog-item border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-white md:mx-0 md:max-w-full"
          >
            <figure>
              <img
                src="./images/ns-img-463.png"
                alt="Abstract green and gold blurred for Investment dashboard"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="space-y-6 p-6">
              <div className="flex items-center gap-3.5 xl:gap-6">
                <span className="badge badge-green">Investment</span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                      className="stroke-secondary"
                      strokeMiterlimit="10"
                    />
                    <path
                      d="M10.5 5.625V10H14.875"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.25 16.875V17.5H15.5"
                      className="stroke-secondary"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-tagline-3 text-secondary font-normal whitespace-nowrap"
                  >
                    25 Hours
                  </span>
                </span>
              </div>
              <div className="space-y-2">
                <p className="xl:text-heading-5 text-heading-6 text-secondary">
                  Setting up your dashboard
                </p>
                <p className="line-clamp-2">
                  Customize your experience and create a system that works for
                  you.
                </p>
              </div>
              <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog-details.html"
    className="btn-md-v2 btn-v2-white group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

            </div>
          </article>
        </div>
      </div>
    </div>
    <div data-ns-animate data-delay="0.2" className="mt-14 text-center">
      <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./blog.html"
    className="btn-lg-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

    </div>
  </div>
</section>

      
<section
  className="bg-background-2 dark:bg-background-5 pt-[50px] pb-[100px] md:pt-[100px] md:pb-[200px] dark:md:pb-[100px]"
>
  <div className="main-container">
    <div className="mb-[35px] space-y-5 text-center md:mb-[70px]">
      <span data-ns-animate data-delay="0.1" className="badge badge-ivory">More features</span>
      <div className="space-y-3">
        <h2 data-ns-animate data-delay="0.2">Featured guides</h2>
        <p data-ns-animate data-delay="0.3" className="mx-auto max-w-[578px]">
          Our platform is designed with a focus on performance, usability, and innovation,
          delivering a seamless experience tailored to modern needs.
        </p>
      </div>
    </div>
    <div className="grid grid-cols-12 gap-y-10 md:gap-8">
      <div data-ns-animate data-delay="0.4" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="space-y-6 text-center">
          <div className="mx-auto">
            <span className="ns-shape-9 text-secondary dark:text-accent text-[52px]"> </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-heading-5">How to automate repetitive</h3>
            <p>Learn how to streamline your workflow with smart automation.</p>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.5" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="space-y-6 text-center">
          <div className="mx-auto">
            <span className="ns-shape-3 text-secondary dark:text-accent text-[52px]"> </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-heading-5">Making sense of your data</h3>
            <p>
              Monitor your suppliers, manage purchase orders seamlessly, and keep an eye on your
            </p>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.6" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="space-y-6 text-center">
          <div className="mx-auto">
            <span className="ns-shape-12 text-secondary dark:text-accent text-[52px]"> </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-heading-5">Best practices for managing</h3>
            <p>
              Help your team stay aligned and productive using shared dashboards and custom roles.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      
<section
  className="bg-background-3 dark:bg-background-5 pt-[100px] pb-[100px] xl:pt-[200px] dark:pt-[100px]"
>
  <div className="main-container">
    <div className="mb-[70px] space-y-3 text-center">
      <h2 data-ns-animate data-delay="0.1">Video tutorials</h2>
      <p data-ns-animate data-delay="0.2" className="mx-auto max-w-[620px]">
        Our innovative, dynamic, and talented team is the driving force behind our success. Each
        member brings a unique blend of expertise
      </p>
    </div>
    <div className="grid grid-cols-12 gap-y-8 md:gap-8">
      <div data-ns-animate data-delay="0.3" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="group relative h-full overflow-hidden rounded-[20px] md:max-h-[408px]">
          <figure className="h-full w-full">
            <img
              src="./images/ns-img-386.png"
              alt="Intro to Nexsas video tutorial thumbnail"
              className="h-full w-full object-cover"
            />
          </figure>
          <div
            className="bg-secondary/10 absolute right-0 bottom-2.5 left-0 mx-auto w-[95%] rounded-xl p-6 text-center backdrop-blur-[10px] transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-full md:opacity-0"
          >
            <h3 className="text-heading-5 text-accent">Intro to Nexsas</h3>
            <p className="flex items-center justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                  stroke="#FCFCFC"
                  strokeOpacity="0.6"
                  strokeMiterlimit="10"
                />
                <path
                  d="M10 5.625V10H14.375"
                  stroke="#FCFCFC"
                  strokeOpacity="0.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-accent/60 text-tagline-3">25 Hours</span>
            </p>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.4" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="group relative h-full overflow-hidden rounded-[20px] md:max-h-[408px]">
          <figure>
            <img src="./images/ns-img-387.png" alt="Intro to React video tutorial thumbnail" />
          </figure>
          <div
            className="bg-secondary/10 absolute right-0 bottom-2.5 left-0 mx-auto w-[95%] translate-y-0 rounded-xl p-6 text-center opacity-100 backdrop-blur-[10px] transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-full md:opacity-0"
          >
            <h3 className="text-heading-5 text-accent">Intro to React</h3>
            <p className="flex items-center justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                  stroke="#FCFCFC"
                  strokeOpacity="0.6"
                  strokeMiterlimit="10"
                />
                <path
                  d="M10 5.625V10H14.375"
                  stroke="#FCFCFC"
                  strokeOpacity="0.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-accent/60 text-tagline-3">25 Hours</span>
            </p>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.5" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="group relative h-full overflow-hidden rounded-[20px] md:max-h-[408px]">
          <figure>
            <img src="./images/ns-img-388.png" alt="Intro to JavaScript video tutorial thumbnail" />
          </figure>
          <div
            className="bg-secondary/10 absolute right-0 bottom-2.5 left-0 mx-auto w-[95%] translate-y-0 rounded-xl p-6 text-center opacity-100 backdrop-blur-[10px] transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-full md:opacity-0"
          >
            <h3 className="text-heading-5 text-accent">Intro to JavaScript</h3>
            <p className="flex items-center justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                  stroke="#FCFCFC"
                  strokeOpacity="0.6"
                  strokeMiterlimit="10"
                />
                <path
                  d="M10 5.625V10H14.375"
                  stroke="#FCFCFC"
                  strokeOpacity="0.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-accent/60 text-tagline-3">25 Hours</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      
<section
  className="md:py-[200px] dark:md:py-[100px] sm:py-[100px] py-[50px] bg-background-3 dark:bg-background-5"
>
  <div data-ns-animate data-delay="0.1" className="cards-marquee-container">
    <div className="flex items-center justify-center gap-8 mb-14">
      
      <div
        className="min-w-[360px] min-h-[270px] bg-background-2 hover:bg-secondary dark:bg-background-6 hover:dark:bg-background-8 rounded-[20px] relative p-8 flex flex-col gap-y-8 z-0 overflow-hidden justify-between group transition-all duration-700 ease-in-out ml-8"
      >
        <figure
          className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 rotate-[-78deg] -right-[160%] -top-[210%] transition-all duration-1000 ease-in-out transform group-hover:scale-110 select-none pointer-events-none"
        >
          <img
            src="./images/ns-img-516.png"
            alt="review-bg"
            className="w-full h-full object-cover"
          />
        </figure>
        <div
          className="transition-all duration-700 ease-in-out transform group-hover:translate-y-[4px]"
        >
          <p
            className="group-hover:text-white text-secondary/60 dark:text-accent/60 text-lg mb-2 transition-colors duration-700 ease-in-out"
          >
            Total users
          </p>
          <h3
            className="group-hover:text-ns-yellow text-secondary dark:text-accent transition-colors duration-700 ease-in-out"
          >
            2.18+
          </h3>
        </div>
        <p
          className="group-hover:text-accent/60 text-secondary/60 dark:text-accent/60 transition-all duration-700 ease-in-out transform group-hover:translate-y-[-6px] group-hover:opacity-90"
        >
          Million active users
        </p>
      </div>
      
      <div
        className="min-w-[360px] min-h-[270px] bg-background-2 hover:bg-secondary dark:bg-background-6 hover:dark:bg-background-8 rounded-[20px] relative p-8 flex flex-col gap-y-8 z-0 overflow-hidden justify-between group transition-all duration-700 ease-in-out"
      >
        <figure
          className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 rotate-[-78deg] -right-[160%] -top-[210%] transition-all duration-1000 ease-in-out transform group-hover:scale-110 select-none pointer-events-none"
        >
          <img
            src="./images/ns-img-516.png"
            alt="review-bg"
            className="w-full h-full object-cover"
          />
        </figure>
        <div
          className="transition-all duration-700 ease-in-out transform group-hover:translate-y-[4px]"
        >
          <p
            className="group-hover:text-white text-secondary/60 dark:text-accent/60 text-lg mb-2 transition-colors duration-700 ease-in-out"
          >
            System uptime
          </p>
          <h3
            className="group-hover:text-ns-yellow text-secondary dark:text-accent transition-colors duration-700 ease-in-out"
          >
            89.7%
          </h3>
        </div>
        <p
          className="group-hover:text-accent/60 text-secondary/60 dark:text-accent/60 transition-all duration-700 ease-in-out transform group-hover:translate-y-[-6px] group-hover:opacity-90"
        >
          Average system availability
        </p>
      </div>
      
      <div
        className="min-w-[360px] min-h-[270px] bg-background-2 hover:bg-secondary dark:bg-background-6 hover:dark:bg-background-8 rounded-[20px] relative p-8 flex flex-col gap-y-8 z-0 overflow-hidden justify-between group transition-all duration-700 ease-in-out"
      >
        <figure
          className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 rotate-[-78deg] -right-[160%] -top-[210%] transition-all duration-1000 ease-in-out transform group-hover:scale-110 select-none pointer-events-none"
        >
          <img
            src="./images/ns-img-516.png"
            alt="review-bg"
            className="w-full h-full object-cover"
          />
        </figure>
        <div
          className="transition-all duration-700 ease-in-out transform group-hover:translate-y-[4px]"
        >
          <p
            className="group-hover:text-white text-secondary/60 dark:text-accent/60 text-lg mb-2 transition-colors duration-700 ease-in-out"
          >
            Global reach
          </p>
          <h3
            className="group-hover:text-ns-yellow text-secondary dark:text-accent transition-colors duration-700 ease-in-out"
          >
            70+
          </h3>
        </div>
        <p
          className="group-hover:text-accent/60 text-secondary/60 dark:text-accent/60 transition-all duration-700 ease-in-out transform group-hover:translate-y-[-6px] group-hover:opacity-90"
        >
          Countries served worldwide
        </p>
      </div>
      
      <div
        className="min-w-[360px] min-h-[270px] bg-background-2 hover:bg-secondary dark:bg-background-6 hover:dark:bg-background-8 rounded-[20px] relative p-8 flex flex-col gap-y-8 z-0 overflow-hidden justify-between group transition-all duration-700 ease-in-out"
      >
        <figure
          className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 rotate-[-78deg] -right-[160%] -top-[210%] transition-all duration-1000 ease-in-out transform group-hover:scale-110 select-none pointer-events-none"
        >
          <img
            src="./images/ns-img-516.png"
            alt="review-bg"
            className="w-full h-full object-cover"
          />
        </figure>
        <div
          className="transition-all duration-700 ease-in-out transform group-hover:translate-y-[4px]"
        >
          <p
            className="group-hover:text-white text-secondary/60 dark:text-accent/60 text-lg mb-2 transition-colors duration-700 ease-in-out"
          >
            Response time
          </p>
          <h3
            className="group-hover:text-ns-yellow text-secondary dark:text-accent transition-colors duration-700 ease-in-out"
          >
            3 minutes
          </h3>
        </div>
        <p
          className="group-hover:text-accent/60 text-secondary/60 dark:text-accent/60 transition-all duration-700 ease-in-out transform group-hover:translate-y-[-6px] group-hover:opacity-90"
        >
          Average support response
        </p>
      </div>
      
      <div
        className="min-w-[360px] min-h-[270px] bg-background-2 hover:bg-secondary dark:bg-background-6 hover:dark:bg-background-8 rounded-[20px] relative p-8 flex flex-col gap-y-8 z-0 overflow-hidden justify-between group transition-all duration-700 ease-in-out"
      >
        <figure
          className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 rotate-[-78deg] -right-[160%] -top-[210%] transition-all duration-1000 ease-in-out transform group-hover:scale-110 select-none pointer-events-none"
        >
          <img
            src="./images/ns-img-516.png"
            alt="review-bg"
            className="w-full h-full object-cover"
          />
        </figure>
        <div
          className="transition-all duration-700 ease-in-out transform group-hover:translate-y-[4px]"
        >
          <p
            className="group-hover:text-white text-secondary/60 dark:text-accent/60 text-lg mb-2 transition-colors duration-700 ease-in-out"
          >
            Enterprise clients
          </p>
          <h3
            className="group-hover:text-ns-yellow text-secondary dark:text-accent transition-colors duration-700 ease-in-out"
          >
            150+
          </h3>
        </div>
        <p
          className="group-hover:text-accent/60 text-secondary/60 dark:text-accent/60 transition-all duration-700 ease-in-out transform group-hover:translate-y-[-6px] group-hover:opacity-90"
        >
          Active enterprise customers
        </p>
      </div>
    </div>
  </div>
</section>

      
<section className="md:pt-[100px] md:pb-[200px] sm:pb-[100px] pb-[50px]">
  <div
    className="2xl:max-w-[1440px] xl:max-w-[1240px] lg:max-w-[980px] lg:mx-auto sm:mx-10 mx-5 rounded-4xl bg-white dark:bg-background-8 md:py-[70px] py-[35px] relative lg:min-h-[740px] overflow-hidden z-10"
  >
    <figure
      data-ns-animate
      data-delay="0.6"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 size-[1000px] mx-auto -z-10 rotate-336 select-none pointer-events-none"
    >
      <img src="./images/ns-img-508.png" className="size-full" alt="gradient" />
    </figure>
    <div className="text-center md:space-y-14 space-y-8">
      <div className="space-y-5">
        <span data-ns-animate data-delay="0.1" className="badge badge-green"
          >Integration</span
        >
        <div className="space-y-3">
          <h2 data-ns-animate data-delay="0.2">Templates & tools</h2>
          <p
            data-ns-animate
            data-delay="0.3"
            className="max-w-[490px] mx-auto md:px-0 px-5"
          >
            Make setup simple with ready-to-use templates for various projects,
            ensuring you can hit the ground running without any hassle. Whether
            you're launching a new website
          </p>
        </div>
      </div>
      <div
        data-ns-animate
        data-delay="0.4"
        className="text-center integration-button"
      >
        <div
  className="group/btn-v2  mx-auto inline-block w-[85%] rounded-full transition-transform duration-500 ease-in-out md:mx-0 md:w-auto"
>
  <a
    href="./integration.html"
    className="btn-lg-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 mx-auto inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-center font-medium text-nowrap lowercase transition-all duration-500 ease-in-out md:mx-0 md:h-auto md:w-auto"
  >
    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
      >Read more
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

      </div>
    </div>
    <div
      className="lg:absolute lg:w-1/2 lg:max-w-[400px] 2xl:max-w-[582px] 2xl:left-0 xl:left-20 lg:left-10 left-5 bottom-0 lg:bottom-auto lg:top-0 lg:block hidden"
    >
      <div
        className="flex flex-row flex-wrap lg:flex-col gap-5 lg:gap-[40px] 2xl:ps-[70px] lg:py-[70px] py-10 relative h-full"
      >
        <div
          className="flex gap-5 lg:gap-8 xl:gap-[75px] lg:ms-[60px] xl:ms-[100px]"
        >
          <figure
            data-ns-animate
            data-delay="0.2"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/google-meet.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
        <div className="flex gap-5 lg:gap-8 xl:gap-[75px] lg:self-start">
          <figure
            data-ns-animate
            data-delay="0.3"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/gmail.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
          <figure
            data-ns-animate
            data-delay="0.4"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/marvel.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
        <div
          className="flex gap-5 lg:gap-8 xl:gap-[75px] lg:ms-[60px] xl:ms-[100px]"
        >
          <figure
            data-ns-animate
            data-delay="0.5"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/confluence.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
          <figure
            data-ns-animate
            data-delay="0.6"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/framer.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
        <div
          className="flex gap-5 lg:gap-8 xl:gap-[75px] lg:ms-[100px] xl:ms-[185px]"
        >
          <figure
            data-ns-animate
            data-delay="0.7"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/vl.svg"
                className="size-full dark:hidden"
                alt="integration icon"
              />
              <img
                src="./images/icons/vl-white.svg"
                className="size-full hidden dark:block"
                alt="integration icon"
              />
            </div>
          </figure>
          <figure
            data-ns-animate
            data-delay="0.8"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/edge.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
      </div>
    </div>
    <div
      className="lg:absolute lg:w-1/2 lg:max-w-[400px] 2xl:max-w-[582px] 2xl:right-0 xl:right-28 lg:right-10 right-5 bottom-0 lg:bottom-auto lg:top-0 lg:block hidden"
    >
      <div
        className="flex flex-row flex-wrap lg:flex-col gap-5 lg:gap-[40px] 2xl:pe-[70px] lg:py-[70px] py-10 relative h-full"
      >
        <div className="flex lg:self-end lg:me-[60px] xl:me-[100px]">
          <figure
            data-ns-animate
            data-delay="0.2"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/confluence.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
        <div className="flex gap-8 lg:gap-[50px] xl:gap-[75px] lg:self-end">
          <figure
            data-ns-animate
            data-delay="0.3"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/slack.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
          <figure
            data-ns-animate
            data-delay="0.4"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/snapchat.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
        <div
          className="flex gap-8 lg:gap-[50px] xl:gap-[75px] lg:me-[60px] lg:self-end xl:me-[100px]"
        >
          <figure
            data-ns-animate
            data-delay="0.5"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/google.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
          <figure
            data-ns-animate
            data-delay="0.6"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/ms_yammer.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
        <div
          className="flex gap-8 lg:gap-[50px] xl:gap-[75px] lg:me-[100px] xl:me-[185px] self-end"
        >
          <figure
            data-ns-animate
            data-delay="0.7"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/microsoft.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
          <figure
            data-ns-animate
            data-delay="0.8"
            className="size-[100px] 2xl:size-[120px] flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
          >
            <div
              className="size-[80px] 2xl:size-[100px] bg-white dark:bg-background-6 rounded-full p-6"
            >
              <img
                src="./images/icons/figma.svg"
                className="size-full"
                alt="integration icon"
              />
            </div>
          </figure>
        </div>
      </div>
    </div>

    
    <div
      className="lg:hidden flex gap-4 flex-wrap items-center justify-center md:mt-20 mt-8 sm:px-10 px-6"
    >
      <figure
        data-ns-animate
        data-delay="0.4"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/google-meet.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.4"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/gmail.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.4"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/marvel.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.4"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/confluence.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.5"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/framer.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.5"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/vl.svg"
            className="size-full dark:hidden"
            alt="integration icon"
          />
          <img
            src="./images/icons/vl-white.svg"
            className="size-full hidden dark:block"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.5"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/edge.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>

      <figure
        data-ns-animate
        data-delay="0.5"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/confluence.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.6"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/slack.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.6"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/snapchat.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.6"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/google.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.6"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/ms_yammer.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.7"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/microsoft.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
      <figure
        data-ns-animate
        data-delay="0.7"
        className="sm:size-[75px] size-14 flex items-center justify-center bg-background-2 dark:bg-background-7 rounded-full"
      >
        <div
          className="sm:size-[60px] size-10 bg-white dark:bg-background-6 rounded-full p-2"
        >
          <img
            src="./images/icons/figma.svg"
            className="size-full"
            alt="integration icon"
          />
        </div>
      </figure>
    </div>
  </div>
</section>

      
<section className="bg-background-3 dark:bg-background-5 py-[50px] md:py-[100px]">
  <div className="main-container">
    <div className="mb-[70px] space-y-3 text-center">
      <h2 data-ns-animate data-delay="0.1">Join the Nexsas community</h2>
      <p data-ns-animate data-delay="0.2">
        Ask questions, share solutions, and connect with other users around the world.
      </p>
    </div>
    <div className="grid grid-cols-12 gap-y-8 md:gap-8">
      <div data-ns-animate data-delay="0.3" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div
          className="bg-background-1 dark:bg-background-6 space-y-6 rounded-[20px] p-7 text-center sm:p-11"
        >
          <div className="mx-auto">
            <span className="ns-shape-9 text-secondary dark:text-accent text-[52px]"> </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-heading-5">Open discussions</h3>
            <p>Learn how to streamline your workflow with smart automation.</p>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.4" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div
          className="bg-background-1 dark:bg-background-6 space-y-6 rounded-[20px] p-7 text-center sm:p-11"
        >
          <div className="mx-auto">
            <span className="ns-shape-3 text-secondary dark:text-accent text-[52px]"> </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-heading-5">Use case sharing</h3>
            <p>
              Monitor your suppliers, manage purchase orders seamlessly, and keep an eye on your
            </p>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.5" className="col-span-12 md:col-span-6 lg:col-span-4">
        <div
          className="bg-background-1 dark:bg-background-6 space-y-6 rounded-[20px] p-7 text-center sm:p-11"
        >
          <div className="mx-auto">
            <span className="ns-shape-12 text-secondary dark:text-accent text-[52px]"> </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-heading-5">Feedback & feature requests</h3>
            <p>
              Help your team stay aligned and productive using shared dashboards and custom roles.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      
<section
  className="py-[50px] md:py-20 lg:py-28 dark:bg-background-5 bg-white"
  aria-label="Use Case Overview"
>
  <div className="main-container">
    <div className="flex items-center flex-col lg:flex-row justify-between">
      <div
        className="xl:max-w-[650px] lg:max-w-[476px] max-[400px]:max-w-[300px] w-full space-y-5 text-center lg:text-left"
      >
        <span
          data-ns-animate
          data-delay="0.3"
          className="badge badge-green badge-green"
          >Get started</span
        >
        <div className="space-y-3">
          <h2
            data-ns-animate
            data-delay="0.4"
            className="text-secondary dark:text-accent text-heading-5 sm:text-heading-4 lg:text-heading-2"
          >
            Ready to start earning with Nexsas?
            <span className="text-primary-500 hidden"></span>
          </h2>
          <p data-ns-animate data-delay="0.5">If you have any questions, feel free to reach out to our team.</p>
        </div>
      </div>

      <div
        className="lg:basis-[486px] space-y-6 md:ml-0 xl:ml-[80px] pt-[40px] lg:pt-[67px] w-full sm:w-[80%] md:w-[60%]"
      >
        <form
          data-ns-animate
          data-delay="0.6"
          action="#"
          method="post"
          className="flex items-center flex-col gap-5 sm:flex-row justify-start lg:gap-3"
        >
          <input
            type="email"
            name="email"
            id="userEmail-cta-v1"
            placeholder="Enter your email"
            required
            className="px-[18px] shadow-1 h-12 py-3 placeholder:text-secondary/50 rounded-full border border-stroke-1 lg:max-w-[340px] md:w-[71%] w-full max-[376px]:w-full dark:border-stroke-7 dark:placeholder:text-accent/60 focus:outline-none focus:border-primary-600 dark:focus:border-primary-400 dark:text-accent placeholder:font-normal font-normal"
          />

          <div className="group w-full md:w-auto inline-block">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 group-hover:bg-secondary text-center transition-all duration-500 ease-in-out md:h-12 font-normal text-nowrap group-hover:scale-101 lowercase shadow-1 bg-primary-500 border-stroke-7 text-white text-tagline-1 px-5 py-2.5 w-full md:w-auto mx-auto md:mx-0 hover:btn-secondary dark:hover:btn-accent"
            >
              <span
                className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase"
                >Get started
              </span>

              <div className="relative overflow-hidden size-6">
                
                <span
                  className="group-hover:translate-x-1 -translate-x-6 absolute inset-0 transition-transform duration-300 ease-in-out"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path d="M11 5H13V7H11V5Z" fill="white" />
                    <path d="M5 5H7V7H5V5Z" fill="white" />
                    <path d="M14 8H16V10H14V8Z" fill="white" />
                    <path d="M8 8H10V10H8V8Z" fill="white" />
                    <path d="M17 11H19V13H17V11Z" fill="white" />
                    <path d="M11 11H13V13H11V11Z" fill="white" />
                    <path d="M14 14H16V16H14V14Z" fill="white" />
                    <path d="M8 14H10V16H8V14Z" fill="white" />
                    <path d="M11 17H13V19H11V17Z" fill="white" />
                    <path d="M5 17H7V19H5V17Z" fill="white" />
                  </svg>
                </span>

                
                <span
                  className="group-hover:translate-x-6 absolute -translate-x-2 transition-transform duration-300 ease-in-out"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path d="M11 5H13V7H11V5Z" fill="white" />
                    <path d="M5 5H7V7H5V5Z" fill="white" />
                    <path d="M14 8H16V10H14V8Z" fill="white" />
                    <path d="M8 8H10V10H8V8Z" fill="white" />
                    <path d="M17 11H19V13H17V11Z" fill="white" />
                    <path d="M11 11H13V13H11V11Z" fill="white" />
                    <path d="M14 14H16V16H14V14Z" fill="white" />
                    <path d="M8 14H10V16H8V14Z" fill="white" />
                    <path d="M11 17H13V19H11V17Z" fill="white" />
                    <path d="M5 17H7V19H5V17Z" fill="white" />
                  </svg>
                </span>
              </div>
            </button>
          </div>
        </form>
        <ul
          className="flex flex-row items-center justify-center gap-x-4 sm:gap-x-6 sm:gap-y-0 gap-y-5 lg:justify-start"
        >
          <li
            data-ns-animate
            data-delay="0.7"
            className="flex items-center justify-center gap-2"
          >
            <span
              className="size-[18px] bg-secondary dark:bg-accent rounded-full flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="7"
                viewBox="0 0 10 7"
                fill="none"
                aria-hidden="true"
                className="fill-white dark:fill-secondary"
              >
                <path
                  d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                />
              </svg>
            </span>
            <p className="text-tagline-3 sm:text-tagline-2">
              No credit card required
            </p>
          </li>
          <li
            data-ns-animate
            data-delay="0.8"
            className="flex items-center justify-center gap-2"
          >
            <span
              className="size-[18px] bg-secondary dark:bg-accent rounded-full flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="7"
                viewBox="0 0 10 7"
                fill="none"
                aria-hidden="true"
                className="fill-white dark:fill-secondary"
              >
                <path
                  d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                />
              </svg>
            </span>
            <p className="text-tagline-3 sm:text-tagline-2">14-Day free trial</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
    </MainLayout>
  );
}

export default TutorialPage;
