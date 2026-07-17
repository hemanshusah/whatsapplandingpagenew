import React from 'react';
import MainLayout from '../components/layout/MainLayout';

function ContactPage() {
  return (
    <MainLayout>
      <section
  className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-20 xl:pt-[180px] xl:pb-[100px]"
  aria-label="Contact Information and Form"
>
  <div className="main-container">
    <div className="space-y-[70px]">
      
      <div className="mx-auto max-w-[680px] space-y-3 text-center">
        <h2 data-ns-animate data-delay="0.2">Reach out to our support team for help.</h2>
        <p data-ns-animate data-delay="0.3">
          Whether you have a question, need technical assistance, or just want some guidance, our
          support team is here to help. We're available around the clock to provide quick and
          friendly support.
        </p>
      </div>

      <div
        className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-[70px]"
      >
        
        <div data-ns-animate data-delay="0.4" className="flex flex-col gap-8 md:flex-row lg:flex-col">
          
          <div
            className="bg-secondary dark:bg-background-6 relative w-full space-y-6 overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]"
          >
            
            <figure
              className="pointer-events-none absolute top-[-187px] left-[174px] size-[350px] -rotate-[78deg] overflow-hidden select-none"
            >
              <img
                src="./images/ns-img-510.png"
                alt="Decorative gradient overlay"
                className="size-full object-cover"
              />
            </figure>
            <figure className="mx-auto size-10 overflow-hidden">
              <img
                src="./images/icons/home.svg"
                alt="Office location icon"
                className="size-full object-cover"
              />
            </figure>

            <div className="space-y-2.5">
              <p className="text-heading-6 text-accent">Our Address</p>
              <p className="text-accent/60">2464 Royal Ln. Mesa, New Jersey 45463</p>
            </div>
          </div>

          
          <div
            className="card-item bg-secondary dark:bg-background-6 relative w-full overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]"
          >
            
            <figure
              className="pointer-events-none absolute top-[-206px] left-[-36px] size-[350px] rotate-[62deg] overflow-hidden select-none"
            >
              <img
                src="./images/ns-img-509.png"
                alt="Decorative gradient overlay"
                className="size-full object-cover"
              />
            </figure>

            <div className="space-y-6">
              <figure className="mx-auto size-10 overflow-hidden">
                <img
                  src="./images/icons/mail-open.svg"
                  alt="Email icon"
                  className="size-full object-cover"
                />
              </figure>

              <div className="space-y-2.5">
                <p className="text-heading-6 text-accent">Email Us</p>
                <p className="text-accent/60">
                  <a href="mailto:hello@Nexsas.com">hello@Nexsas.com</a>
                </p>
              </div>
            </div>
          </div>

          
          <div
            className="bg-secondary dark:bg-background-6 relative w-full overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]"
          >
            
            <figure
              className="pointer-events-none absolute top-[-264px] left-[-255px] size-[450px] select-none"
            >
              <img src="./images/ns-img-498.png" alt="Decorative gradient overlay" />
            </figure>

            <div className="space-y-6">
              <figure className="mx-auto size-10 overflow-hidden">
                <img
                  src="./images/icons/phone-right.svg"
                  alt="Phone icon"
                  className="size-full object-cover"
                />
              </figure>

              <div className="space-y-2.5">
                <p className="text-heading-6 text-accent">Call Us</p>
                <p className="text-accent/60">
                  <a href="tel:+391035256845933">+391 (0)35 2568 4593</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        
        <div
          data-ns-animate
          data-delay="0.3"
          className="dark:bg-background-6 mx-auto w-full max-w-[847px] rounded-4xl bg-white p-6 md:p-8 lg:p-11"
        >
          <form action="/index.html" method="POST" className="space-y-8">
            
            <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
              
              <div className="w-full space-y-2 lg:max-w-[364px]">
                <label
                  for="fullname"
                  className="text-tagline-2 text-secondary dark:text-accent block font-medium"
                  >Your name</label
                >
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  placeholder="Enter your name"
                  required
                  autoComplete="name"
                  className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
                />
              </div>

              
              <div className="w-full max-w-[364px] space-y-2">
                <label
                  for="number"
                  className="text-tagline-2 text-secondary dark:text-accent block font-medium"
                  >Your number</label
                >
                <input
                  type="text"
                  id="number"
                  name="number"
                  placeholder="Enter your number"
                  required
                  autoComplete="tel"
                  className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
                />
              </div>
            </div>

            
            <div className="space-y-2">
              <label
                for="email"
                className="text-tagline-2 text-secondary dark:text-accent block font-medium"
                >Email address</label
              >
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
              />
            </div>

            
            <div className="space-y-2">
              <label
                for="subject"
                className="text-tagline-2 text-secondary dark:text-accent block font-medium"
                >Subject</label
              >
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter your subject"
                required
                className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
              />
            </div>

            
            <div className="space-y-2">
              <label
                for="message"
                className="text-tagline-2 text-secondary dark:text-accent block font-medium"
                >Write message</label
              >
              <textarea
                id="message"
                name="message"
                rows="7"
                placeholder="Enter your messages"
                required
                className="dark:bg-background-6 dark:border-stroke-7 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:focus-visible:border-stroke-4/20 placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent w-full rounded-xl border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
              ></textarea>
            </div>

            
            <fieldset className="mb-4 flex items-center gap-2">
              <label for="terms" className="flex items-center gap-x-3">
                <input id="terms" type="checkbox" className="peer sr-only" required />
                <span
                  className="border-stroke-3 dark:border-stroke-7 after:bg-primary-500 peer-checked:border-primary-500 relative size-4 cursor-pointer rounded-full border after:absolute after:top-1/2 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:opacity-0 peer-checked:after:opacity-100"
                ></span>
              </label>
              <label
                for="terms"
                className="text-tagline-3 text-secondary/60 dark:text-accent/60 cursor-pointer"
              >
                I agree with the
                <a href="#" className="text-primary-500 text-tagline-3 underline"
                  >terms and conditions</a
                >
              </label>
            </fieldset>

            
            <button
              type="submit"
              className="btn btn-md btn-secondary hover:btn-primary dark:btn-accent w-full first-letter:uppercase before:content-none"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>

      
<section
  className="md:pt-[80px] lg:pt-[100px] pb-[100px] md:pb-[150px] lg:pb-[200px]"
  aria-label="Location Map"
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

export default ContactPage;
