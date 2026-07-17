import React from 'react';
import MainLayout from '../components/layout/MainLayout';

function CaseStudyDetailsPage() {
  return (
    <MainLayout>
      <section className="pt-32 pb-24 sm:pt-36 md:pt-42 md:pb-28 lg:pb-32 xl:pt-[180px] xl:pb-[200px]">
  <div className="main-container">
    <div className="space-y-[70px]">
      <h2
        data-ns-animate
        data-delay="0.2"
        className="text-heading-3 max-w-[884px]"
        id="client-overview"
      >
        The client overview provides a comprehensive snapshot of our client's
      </h2>

      <figure data-ns-animate data-delay="0.3" className="max-w-[1290px] overflow-hidden rounded-4xl">
        <img
          src="./images/ns-img-492.png"
          alt="Detailed view of Velocity Finance case study implementation"
          className="size-full object-cover"
        />
      </figure>

      <div className="case-study-details mx-auto max-w-[950px] space-y-[72px]">
        <ul aria-label="Company Information" className="space-y-2" data-ns-animate data-delay="0.4">
          <li className="text-accent/60 dark:!text-accent/60">
            <strong className="text-secondary dark:!text-accent">Company: </strong>
            Velocity finance
          </li>
          <li className="text-accent/60 dark:!text-accent/60">
            <strong className="text-secondary dark:!text-accent">Industry: </strong>
            Fintech
          </li>

          <li className="text-accent/60 dark:!text-accent/60">
            <strong className="text-secondary dark:!text-accent">Team Size: </strong>
            50+ employees
          </li>

          <li className="text-accent/60 dark:!text-accent/60">
            <strong className="text-secondary dark:!text-accent">Headquarters: </strong>
            New York, NY
          </li>
          <li className="text-accent/60 dark:!text-accent/60">
            <strong className="text-secondary dark:!text-accent">Use case: </strong>
            Financial reporting & real-time analytics
          </li>
        </ul>

        
        <div>
          <h3 data-ns-animate data-delay="0.4" className="text-heading-4" id="results">The results</h3>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-1 lg:grid-cols-3">
            
            <div
              data-ns-animate
              data-delay="0.5"
              className="[&>p]:border-b-stroke-4 dark:[&>p]:border-b-stroke-7 max-w-[306] [&>p]:border-b [&>p]:last:border-b-0"
            >
              <p className="text-secondary dark:text-accent py-4 font-medium">Metric</p>
              <p className="py-4">Manual reporting time</p>
              <p className="py-4">Financial statement accuracy</p>
              <p className="py-4">Leadership meeting prep time</p>
              <p className="py-4">Decision-making speed</p>
            </div>

            
            <div
              data-ns-animate
              data-delay="0.6"
              className="dark:bg-background-6 [&>p]:border-b-stroke-4 dark:[&>p]:border-b-stroke-7 max-w-[306] rounded-[20px] bg-white px-6 text-center [&>p]:border-b [&>p]:last:border-b-0"
            >
              <p className="text-secondary dark:text-accent border-b py-4 font-medium">Before</p>
              <p className="border-b py-4">15+ hours/week</p>
              <p className="border-b py-4">~85%</p>
              <p className="border-b py-4">3 hours</p>
              <p className="py-4">Slower</p>
            </div>

            
            <div
              data-ns-animate
              data-delay="0.7"
              className="[&>p]:border-b-stroke-4 dark:[&>p]:border-b-stroke-7 dark:bg-background-6 max-w-[306] rounded-[20px] bg-white px-6 text-center [&>p]:border-b [&>p]:last:border-b-0"
            >
              <p className="text-secondary dark:text-accent py-4 font-medium">After</p>
              <p className="py-4">2 hours/week</p>
              <p className="py-4">95%+</p>
              <p className="py-4">30 minutes</p>
              <p className="py-4">4x faster</p>
            </div>
          </div>
        </div>

        
        
<section>
  <div className="mx-auto max-w-[950px]">
    <div className="space-y-14">
      
      <div className="space-y-3">
        <h4 data-ns-animate data-delay="0.1" className="text-heading-2" id="testimonials-title">
          What our users say
        </h4>
        <blockquote>
          <p data-ns-animate data-delay="0.2">
            "Nexsas delivered our entire platform ahead of schedule—flawless execution and real
            partnership."
          </p>
        </blockquote>
      </div>

      
      <div
        data-ns-animate
        data-delay="0.3"
        className="bg-secondary dark:bg-background-6 max-w-[950px] space-y-6 rounded-[20px] p-8"
      >
        <figure
          className=" size-14 overflow-hidden rounded-full bg-(image:--color-gradient-7)"
        >
          <img
            src="./images/ns-avatar-5.png"
            className="size-full object-cover"
            alt="Darren Mitchell, CFO at VelocityFinance"
          />
        </figure>
        <blockquote cite="https://velocityfinance.com">
          <p className="dark:text-accent/60 text-white">
            "Nexsas transformed our reporting process, reducing what used to take hours into just a
            few clicks. It has become our definitive source of truth, streamlining our operations
            and enhancing our decision-making capabilities."
          </p>
        </blockquote>

        <div className="pb-4">
          <p className="text-lg leading-[150%] font-medium text-white">Darren Mitchell</p>
          <p className="text-tagline-2 text-accent/60">CFO at VelocityFinance</p>
        </div>
      </div>
    </div>
  </div>
</section>


        
        <div data-ns-animate data-delay="0.2" className="space-y-6">
          <h5 data-ns-animate data-delay="0.2" className="text-heading-4" id="key-features">
            Key Features Used
          </h5>
          <ul data-ns-animate data-delay="0.3" className="space-y-4">
            <li
              className="text-secondary/60 dark:!text-accent/60 flex items-center justify-start gap-x-3"
            >
              <span className="bg-secondary dark:bg-accent size-2 rounded-full"> </span> Real-time
              analytics dashboards
            </li>
            <li
              className="text-secondary/60 dark:!text-accent/60 flex items-center justify-start gap-x-3"
            >
              <span className="bg-secondary dark:bg-accent size-2 rounded-full"> </span> Custom
              financial report builder
            </li>
            <li
              className="text-secondary/60 dark:!text-accent/60 flex items-center justify-start gap-x-3"
            >
              <span className="bg-secondary dark:bg-accent size-2 rounded-full"> </span> Automation &
              scheduling tools
            </li>
            <li
              className="text-secondary/60 dark:!text-accent/60 flex items-center justify-start gap-x-3"
            >
              <span className="bg-secondary dark:bg-accent size-2 rounded-full"> </span> Multi-source
              data integrations
            </li>
            <li
              className="text-secondary/60 dark:!text-accent/60 flex items-center justify-start gap-x-3"
            >
              <span className="bg-secondary dark:bg-accent size-2 rounded-full"> </span> Role-based
              permissions
            </li>
          </ul>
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
          className="badge badge-green badge-yellow-v2"
          >Get started</span
        >
        <div className="space-y-3">
          <h2
            data-ns-animate
            data-delay="0.4"
            className="text-secondary dark:text-accent text-heading-5 sm:text-heading-4 lg:text-heading-2"
          >
            Build a complete website using the assistance
            <span className="text-primary-500 hidden"></span>
          </h2>
          <p data-ns-animate data-delay="0.5">Start your free trial today and see your ideas come to life easily and creatively.</p>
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

export default CaseStudyDetailsPage;
