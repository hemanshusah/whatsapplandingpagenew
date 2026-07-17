import React from 'react';

export default function Section4() {
  return (
    <>
<section className="pt-14 md:pt-16 lg:pt-[88px] xl:pt-[100px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
  <div className="main-container">
    <div className="text-center space-y-3 mb-14 md:mb-[70px]">
      <span data-ns-animate data-delay="0.3" className="badge badge-green mb-3.5 md:mb-5">
        Key Features
      </span>
      <h2 data-ns-animate data-delay="0.4">
        Powerful features built to scale <br className="hidden md:block" />
        your WhatsApp
        <span className="text-primary-500 inline-block"> marketing.</span>
      </h2>
      <p data-ns-animate data-delay="0.5" className="lg:max-w-[650px] mx-auto">
        Engage your audience on the platform they use every day. Our tool provides all the infrastructure you need to broadcast, automate, and analyze campaigns.
      </p>
    </div>
    {/* services */}
    <div className="grid grid-cols-12 gap-y-8 md:gap-[42px] sm:gap-6 mb-10 md:mb-14">
      {/* services card-1 */}
      <div data-ns-animate data-delay="0.6" className="col-span-12 lg:col-span-6 sm:col-span-6">
        <div className="bg-white dark:bg-background-6 flex flex-col md:flex-row items-center gap-8 rounded-[20px] py-8 lg:py-14 px-5 md:px-8 overflow-hidden">
          <div className="w-full md:w-1/2 lg:w-auto">
            <div className="inline-block mb-4 lg:mb-6">
              <span className="ns-shape-9 text-[52px] text-secondary dark:text-white" />
            </div>
            <h3 className="font-normal text-heading-6 xl:text-heading-5 md:text-heading-6 mb-2">
              Direct API Access
            </h3>
            <p className="max-w-[275px] mb-6 md:mb-11">
              Connect to the official WhatsApp Business API with high message deliverability and scale.
            </p>
            <div className="flex items-center justify-start">
              <a href="./service-details.html" className="btn btn-md btn-accent block md:inline-block dark:btn-white-dark w-full md:w-auto dark:hover:btn-accent hover:btn-secondary">
                <span>View Detail</span>
              </a>
            </div>
          </div>
          <figure className="w-full md:w-1/2 lg:max-w-[260px] overflow-hidden">
            <img src="./images/ns-img-10.svg" alt="service-1" className="w-full h-auto object-cover dark:hidden inline-block rounded-[12px]" />
            <img src="./images/ns-img-dark-6.svg" alt="service-1" className="w-full h-auto object-cover dark:inline-block hidden rounded-[12px]" />
          </figure>
        </div>
      </div>
      {/* services card-2 */}
      <div data-ns-animate data-delay="0.7" className="col-span-12 lg:col-span-6 sm:col-span-6">
        <div className="bg-white dark:bg-background-6 flex flex-col md:flex-row items-center gap-8 rounded-[20px] py-8 lg:py-14 px-5 md:px-8 overflow-hidden">
          <div className="w-full md:w-1/2 lg:w-auto">
            <div className="inline-block mb-4 md:mb-6">
              <span className="ns-shape-2 text-[52px] text-secondary dark:text-white" />
            </div>
            <h3 className="font-normal text-heading-6 xl:text-heading-5 md:text-heading-6 mb-2">
              Bulk Messaging
            </h3>
            <p className="max-w-[275px] mb-6 md:mb-11">
              Send personalized broadcast campaigns to your entire list with a single click.
            </p>
            <div className="flex items-center justify-start">
              <a href="./service-details.html" className="btn btn-md btn-accent block md:inline-block dark:btn-white-dark w-full md:w-auto dark:hover:btn-accent hover:btn-secondary">
                <span>View Detail</span>
              </a>
            </div>
          </div>
          <figure className="w-full md:w-1/2 lg:max-w-[253px] rounded-[10px] overflow-hidden">
            <img src="./images/ns-img-11.svg" alt="service-1" className="w-full h-auto object-cover dark:hidden inline-block rounded-[10px]" />
            <img src="./images/ns-img-dark-7.svg" alt="service-1" className="w-full h-auto object-cover dark:inline-block hidden rounded-[10px]" />
          </figure>
        </div>
      </div>
      {/* services card-3 */}
      <div data-ns-animate data-delay="0.8" className="col-span-12 md:col-span-6 lg:col-span-4 sm:col-span-6">
        <div className="bg-white dark:bg-background-6 h-full items-center gap-8 rounded-[20px] py-8 md:py-14 px-5 md:px-8 overflow-hidden group">
          <div className="inline-block mb-4 md:mb-6">
            <span className="ns-shape-3 text-[52px] text-secondary dark:text-white" />
          </div>
          <h3 className="font-normal text-heading-6 sm:text-heading-5 mb-2">Opt-in Management</h3>
          <p className="mb-6 md:mb-11">
            Automatically handle customer subscriptions, opt-ins, and unsubscribes to comply with WhatsApp regulations.
          </p>
          <div className="flex space-y-3 mt-8 md:mt-12 mb-8 md:mb-14 flex-col">
            <div className="flex -space-x-3.5">
              <img className="inline-block size-[38px] rounded-full ring-2 ring-ns-yellow dark:ring-background-5 bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]" src="./images/ns-avatar-1.png" alt="Avatar 1" />
              <img className="inline-block size-[38px] rounded-full ring-2 ring-ns-green dark:ring-background-5 bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]" src="./images/ns-avatar-2.png" alt="Avatar 2" />
              <img className="inline-block size-[38px] rounded-full relative z-0 ring-2 ring-ns-red dark:ring-background-5 bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]" src="./images/ns-avatar-3.png" alt="Avatar 3" />
              <div className="inline-flex items-center relative z-10 justify-center size-[38px] bg-white dark:bg-black rounded-full ring-2 ring-primary-400 dark:ring-background-5 text-secondary/80 text-tagline-3 font-medium overflow-hidden">
                <figure>
                  {/* light Icon */}
                  <img src="./images/icons/arrow-up-right.svg" alt="Arrow Icon" className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 group-hover:-translate-y-12 group-hover:translate-x-8 transition-all duration-500 opacity-100 group-hover:opacity-0 inline dark:hidden" />
                  <img src="./images/icons/arrow-up-right.svg" alt="Arrow Icon" className="absolute translate-y-6 -translate-x-12 transition-all duration-500 group-hover:-translate-x-[14px] group-hover:-translate-y-[49%] opacity-0 group-hover:opacity-100 inline-block dark:hidden" />
                  {/* dark Icon */}
                  <img src="./images/icons/arrow-up-right-light.svg" alt="Arrow Icon" className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 group-hover:-translate-y-12 group-hover:translate-x-8 transition-all duration-500 opacity-100 group-hover:opacity-0 dark:inline hidden" />
                  <img src="./images/icons/arrow-up-right-light.svg" alt="Arrow Icon" className="absolute translate-y-6 -translate-x-12 transition-all duration-500 group-hover:-translate-x-[14px] group-hover:-translate-y-[49%] opacity-0 group-hover:opacity-100 dark:inline hidden" />
                </figure>
              </div>
            </div>
            <p className="text-tagline-2">
              <span className="font-normal block text-left text-secondary dark:text-white text-xl mb-1 leading-[1.5]">Trusted by 20k+
              </span>
              Customers across the globe
            </p>
          </div>
          <div className="flex items-center justify-start">
            <a href="./service-details.html" className="btn btn-md btn-accent block md:inline-block dark:btn-white-dark w-full md:w-auto dark:hover:btn-accent hover:btn-secondary">
              <span>View Detail</span>
            </a>
          </div>
        </div>
      </div>
      {/* services card-4 */}
      <div data-ns-animate data-delay="0.9" className="col-span-12 md:col-span-6 lg:col-span-4 sm:col-span-6">
        <div className="group bg-white dark:bg-background-6 items-center gap-8 h-full rounded-[20px] py-8 md:py-14 px-5 md:px-8 border border-stroke-1 dark:border-white/10 overflow-hidden">
          <div className="inline-block mb-4 md:mb-6">
            <span className="ns-shape-12 text-[52px] text-secondary dark:text-white" />
          </div>
          <h3 className="font-normal text-heading-5 text-secondary dark:text-white mb-2">
            Shared Team Inbox
          </h3>
          <p className="mb-6 md:mb-11 text-secondary/60 dark:text-accent/60">
            Collaborate with your team. Multiple support agents can chat and manage customer support from a single WhatsApp number.
          </p>
          <figure className="flex mt-8 md:mt-12 mb-8 md:mb-14 flex-col rounded-[10px] overflow-hidden w-full md:w-1/2 lg:max-w-[338px] lg:w-full">
            <img src="./images/ns-img-12.svg" alt="service-3" className="w-full h-auto object-cover dark:hidden inline-block" />
            <img src="./images/ns-img-dark-8.svg" alt="service-3" className="w-full h-auto object-cover dark:inline-block hidden" />
          </figure>
          <div className="flex items-center justify-start">
            <a href="./service-details.html" className="btn btn-md btn-accent block md:inline-block dark:btn-white-dark w-full md:w-auto dark:hover:btn-accent hover:btn-secondary">
              <span>View Detail</span>
            </a>
          </div>
        </div>
      </div>
      {/* services card-5 */}
      <div data-ns-animate data-delay={1} className="col-span-12 md:col-span-6 lg:col-span-4 sm:col-span-6">
        <div className="group bg-white dark:bg-background-6 items-center gap-8 rounded-[20px] py-8 md:py-14 px-5 md:px-8 overflow-hidden">
          <div className="inline-block mb-4 md:mb-6">
            <span className="ns-shape-7 text-[52px] text-secondary dark:text-white" />
          </div>
          <h3 className="font-normal text-heading-6 sm:text-heading-5 mb-2">Smart Analytics</h3>
          <p className="mb-6 md:mb-11">
            Get real-time insights on your campaign performance, message delivery rates, read rates, and user response metrics.
          </p>
          <figure className="flex mt-8 mb-8 md:mb-14 flex-col rounded-[10px] overflow-hidden w-full md:w-1/2 lg:max-w-[338px] lg:w-full">
            <img src="./images/ns-img-13.svg" alt="service-3" width={338} height={110} className="w-full h-auto object-cover dark:hidden inline-block" />
            <img src="./images/ns-img-dark-9.svg" width={338} height={110} alt="service-3" className="w-full h-auto object-cover dark:inline-block hidden" />
          </figure>
          <div className="flex items-center justify-start">
            <a href="./service-details.html" className="btn btn-md btn-accent block md:inline-block dark:btn-white-dark w-full md:w-auto dark:hover:btn-accent hover:btn-secondary">
              <span>View Detail</span>
            </a>
          </div>
        </div>
      </div>
    </div>
    <div data-ns-animate data-delay="1.1" className="flex justify-center">
      <a href="./services.html" className="btn btn-lg md:btn-xl dark:btn-transparent btn-white block md:inline-block w-full md:w-auto hover:btn-primary">
        <span>View All Features</span>
      </a>
    </div>
  </div>
</section>
    </>
  );
}
