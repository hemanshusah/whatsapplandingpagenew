import React from 'react';

export default function Section2() {
  return (
    <>
<section data-ns-animate data-delay="0.3" className="dark:bg-background-6 overflow-hidden bg-white pt-20 pb-14 sm:pb-36 lg:pt-[88px] xl:pt-[100px] xl:pb-[176px]">
  <div className="main-container">
    {/* TabBar small screen */}
    <div className="tab-mobile mb-14 flex flex-wrap items-center justify-start gap-4 sm:mx-auto sm:max-w-[500px] lg:mb-[72px] lg:hidden">
      <button data-mobile-tab-button className="text-tagline-2 text-secondary/60 dark:text-accent/60 border-stroke-2 dark:border-stroke-7 data-[mobile-active=true]:bg-primary-500 dark:bg-background-7 col-span-6 min-w-16 rounded-full border px-3.5 py-2 font-medium transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] data-[mobile-active=true]:scale-[1.05] data-[mobile-active=true]:text-white">
        Broadcasts
      </button>
      <button data-mobile-tab-button className="text-tagline-2 text-secondary/60 dark:text-accent/60 border-stroke-2 dark:border-stroke-7 data-[mobile-active=true]:bg-primary-500 dark:bg-background-7 col-span-6 min-w-16 rounded-full border px-3.5 py-2 font-medium transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] data-[mobile-active=true]:scale-[1.05] data-[mobile-active=true]:text-white">
        Automation
      </button>
      <button data-mobile-tab-button className="text-tagline-2 text-secondary/60 dark:text-accent/60 border-stroke-2 dark:border-stroke-7 data-[mobile-active=true]:bg-primary-500 dark:bg-background-7 col-span-6 min-w-16 rounded-full border px-3.5 py-2 font-medium transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] data-[mobile-active=true]:scale-[1.05] data-[mobile-active=true]:text-white">
        Contacts
      </button>
      <button data-mobile-tab-button className="text-tagline-2 text-secondary/60 dark:text-accent/60 border-stroke-2 dark:border-stroke-7 data-[mobile-active=true]:bg-primary-500 dark:bg-background-7 col-span-6 min-w-16 rounded-full border px-3.5 py-2 font-medium text-nowrap transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] data-[mobile-active=true]:scale-[1.05] data-[mobile-active=true]:text-white">
        Analytics
      </button>
    </div>
    {/* TabBar large screen */}
    <div role="tablist" data-tab-bar className="tab-bar border-stroke-2 dark:border-stroke-6 relative mb-14 hidden items-center justify-center border-b lg:mb-[72px] lg:flex">
      {/* active-tab-bar  */}
      <div data-active-tab-bar className="bg-primary-500 absolute bottom-[-1px] z-[1] h-[2px] transition-all duration-300 ease-in-out" />
      <button data-tab-button className="data-[state=selected]:text-secondary text-secondary/60 dark:data-[state=selected]:text-accent dark:text-accent/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0">
        <span className="text-tagline-1 font-medium">Broadcasts</span>
      </button>
      <button data-tab-button className="data-[state=selected]:text-secondary text-secondary/60 dark:data-[state=selected]:text-accent dark:text-accent/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0">
        <span className="text-tagline-1 font-medium">Automation</span>
      </button>
      <button data-tab-button className="data-[state=selected]:text-secondary text-secondary/60 dark:data-[state=selected]:text-accent dark:text-accent/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0">
        <span className="text-tagline-1 font-medium">Contacts</span>
      </button>
      <button data-tab-button className="data-[state=selected]:text-secondary text-secondary/60 dark:data-[state=selected]:text-accent dark:text-accent/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0">
        <span className="text-tagline-1 font-medium">Analytics</span>
      </button>
    </div>
    {/* Tab Content-1 */}
    <div data-tab-content>
      <div className="flex w-full flex-col items-start justify-between gap-x-24 gap-y-14 lg:flex-row">
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <span className="badge badge-green mb-3.5 xl:mb-5"> Broadcasts </span>
          <h2 className="lg:text-heading-2 text-heading-4 mb-3">
            Reach thousands of customers <br className="hidden lg:block" />
            instantly with
            <span className="text-primary-500"> Broadcasts</span>
          </h2>
          <p className="mb-6 lg:max-w-[478px] xl:mb-8">
            Send personalized messages, media files, and documents to your entire contact list with a single click. Keep high deliverability and avoid spam filters.
          </p>
          <ul className="mb-7 space-y-1.5 xl:mb-14">
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-6 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Personalized Fields</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Customize every message with custom names and properties.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-46 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Smart Scheduling</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Schedule campaigns to run at peak engagement times.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-47 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Rich Media Support</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Attach images, videos, audio, and documents seamlessly.
                </p>
              </div>
            </li>
          </ul>
          <div>
            <a href="./about.html" className="btn btn-white btn-lg md:btn-xl dark:btn-transparent hover:btn-primary w-full md:w-auto">
              <span>Learn More</span>
            </a>
          </div>
        </div>
        {/* About Image */}
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <div className="flex items-center justify-center">
            <figure className="lg:inline-block">
              <img src="./images/ns-img-6.png" alt="WhatsApp broadcast feature illustration" width={548} height={336} className="w-fit object-cover" />
            </figure>
          </div>
        </div>
      </div>
    </div>
    {/* Tab Content-2 */}
    <div data-tab-content className="hidden">
      <div className="flex w-full flex-col items-start gap-x-24 gap-y-16 lg:flex-row">
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <span className="badge badge-green mb-5"> Automation </span>
          <h2 className="mb-3">
            Automate your engagement with
            <span className="text-primary-500 inline-block"> Chatbots</span>
          </h2>
          <p className="mb-8 lg:max-w-[478px]">
            Build interactive, code-free WhatsApp flows that reply to customer inquiries 24/7, qualify leads, and route support tickets instantly.
          </p>
          <ul className="mb-7 space-y-1.5 md:mb-14">
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-6 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Instant Replies</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Answer common questions instantly without agent intervention.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-46 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Visual Flow Builder</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Design chatbot conversation trees visually with ease.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-47 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">CRM & Webhook Sync</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Push collected lead details directly to your existing systems.
                </p>
              </div>
            </li>
          </ul>
          <div>
            <a href="./about.html" className="btn btn-white btn-lg md:btn-xl dark:btn-transparent hover:btn-primary w-full md:w-auto">
              <span>View Features</span>
            </a>
          </div>
        </div>
        {/* About Image */}
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <div className="flex items-center justify-center">
            <figure className="tab-item-image">
              <img src="./images/ns-img-5.png" alt="WhatsApp Automation feature illustration" />
            </figure>
          </div>
        </div>
      </div>
    </div>
    {/* Tab Content-3 */}
    <div data-tab-content className="hidden">
      <div className="flex w-full flex-col items-start gap-x-24 gap-y-16 lg:flex-row">
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <span className="badge badge-green mb-5"> Contacts </span>
          <h2 className="mb-3">
            Advanced Contact & Group
            <span className="text-primary-500"> Management</span>
          </h2>
          <p className="mb-8 lg:max-w-[478px]">
            Organize your audience with custom tags, custom fields, and segmentations. Keep your customer lists clean, secure, and targetable.
          </p>
          <ul className="mb-7 space-y-1.5 md:mb-14">
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-6 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Easy CSV Imports</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Import thousands of customer contacts in seconds.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-46 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Custom User Tags</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Group contacts by industry, location, or funnel stage.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-47 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Opt-out Compliance</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Automatically handle unsubscribes to comply with WhatsApp rules.
                </p>
              </div>
            </li>
          </ul>
          <div>
            <a href="./about.html" className="btn btn-white btn-lg md:btn-xl dark:btn-transparent hover:btn-primary w-full md:w-auto">
              <span>Explore contacts</span>
            </a>
          </div>
        </div>
        {/* About Image */}
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <figure className="tab-item-image">
            <img src="./images/ns-img-9.png" alt="WhatsApp contact management list illustration" />
          </figure>
        </div>
      </div>
    </div>
    {/* Tab Content-4 */}
    <div data-tab-content className="hidden">
      <div className="flex w-full flex-col items-start gap-x-24 gap-y-16 lg:flex-row">
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <span className="badge badge-green mb-5"> Analytics </span>
          <h2 className="mb-3">
            Real-time Campaign
            <span className="text-primary-500"> Analytics</span>
          </h2>
          <p className="mb-8 lg:max-w-[478px]">
            Track delivery rates, open rates, read rates, and button click metrics in real time. Optimize your campaigns with data-driven insights.
          </p>
          <ul className="mb-7 space-y-1.5 md:mb-14">
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-6 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Delivery Logs</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Monitor delivery status and resolve issues instantly.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-46 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Read Rate Tracking</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  See when customers read your broadcasts and follow up.
                </p>
              </div>
            </li>
            <li className="flex list-none items-center gap-4 py-2">
              <span className="ns-shape-47 text-secondary text-[36px] dark:text-white" />
              <div>
                <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">Link & Button Clicks</strong>
                <p className="text-secondary/60 text-tagline-2 dark:text-accent/60 font-normal">
                  Measure engagement on call-to-action buttons.
                </p>
              </div>
            </li>
          </ul>
          <div>
            <a href="./about.html" className="btn btn-white btn-lg md:btn-xl dark:btn-transparent hover:btn-primary w-full md:w-auto">
              <span>View Dashboard</span>
            </a>
          </div>
        </div>
        {/* About Image */}
        <div className="flex-1 sm:mx-auto sm:max-w-[500px] lg:max-w-full">
          <figure className="tab-item-image">
            <img src="./images/ns-img-8.png" alt="WhatsApp campaign analytics dashboard illustration" />
          </figure>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
