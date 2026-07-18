import React from 'react';
import { PricingButton, LinkPrimaryV2 } from './LeadManagementButtons';

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="9"
      viewBox="0 0 13 9"
      fill="none"
      aria-hidden="true"
      role="img"
    >
      <path
        d="M12.354 0.854028L4.35403 8.85403C4.30759 8.90052 4.25245 8.9374 4.19175 8.96256C4.13105 8.98772 4.06599 9.00067 4.00028 9.00067C3.93457 9.00067 3.86951 8.98772 3.80881 8.96256C3.74811 8.9374 3.69296 8.90052 3.64653 8.85403L0.146528 5.35403C0.0527077 5.26021 0 5.13296 0 5.00028C0 4.8676 0.0527077 4.74035 0.146528 4.64653C0.240348 4.55271 0.367596 4.5 0.500278 4.5C0.63296 4.5 0.760208 4.55271 0.854028 4.64653L4.00028 7.7934L11.6465 0.146528C11.7403 0.0527074 11.8676 -9.88557e-10 12.0003 0C12.133 9.88558e-10 12.2602 0.0527074 12.354 0.146528C12.4478 0.240348 12.5006 0.367596 12.5006 0.500278C12.5006 0.63296 12.4478 0.760208 12.354 0.854028Z"
        fill="black"
      />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section
      data-ns-animate
      data-delay="0.1"
      className="bg-[url('/images/opai-35.jpg')] bg-cover bg-center bg-no-repeat py-[80px] md:py-[120px] xl:py-[156px]"
      aria-labelledby="pricing-heading"
    >
      <div className="main-container">
        <div className="space-y-8 lg:space-y-2">
          {/* text content */}
          <div
            data-ns-animate
            data-delay="0.1"
            className="rounded-3xl bg-white/10 px-2 py-8 md:px-0 md:py-14"
          >
            <h2
              data-ns-animate
              data-delay="0.2"
              className="text-sora-heading-3 lg:text-sora-heading-2 font-sora mx-auto max-w-[400px] text-center font-normal text-white/90"
            >
              Flexible plans that grow with you
            </h2>
          </div>

          {/* pricing cards */}
          <div
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-4 lg:flex-nowrap lg:gap-y-0"
          >
            {/* card one */}
            <div
              data-ns-animate
              data-delay="0.2"
              className="flex h-[550px] w-full max-w-[425px] flex-col items-start justify-between rounded-3xl bg-white p-8"
            >
              <div className="space-y-1">
                <h3 className="font-sora text-sora-heading-4 text-background-13/80 font-normal">Starter</h3>
                <p
                  className="font-inter-tight text-tagline-3 text-background-13/50 max-w-[150px] font-normal"
                >
                  Perfect for getting started
                </p>
              </div>

              <h4 className="font-inter-tight text-it-heading-4 h-10.5 font-normal text-black">
                <span className="text-background-13/30" aria-hidden="true">$</span><span>49</span><span className="text-it-heading-6 text-background-13/30">/mo</span>
              </h4>

              {/* list */}
              <ul className="space-y-2" aria-label="Starter plan features">
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Web-based editor</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Access to 300+ AI voices</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Basic audio export (MP3)</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">5 minutes of voiceover per month</span>
                </li>
              </ul>

              <div className="w-full">
                <PricingButton buttonText="Start free" href="/contact.html" />
              </div>
            </div>

            {/* card two */}
            <div
              data-ns-animate
              data-delay="0.3"
              className="flex h-[550px] w-full max-w-[425px] flex-col items-start justify-between rounded-3xl bg-white p-8"
            >
              <div className="space-y-1">
                <h3 className="font-sora text-sora-heading-4 text-background-13/80 font-normal">Pro</h3>
                <p
                  className="font-inter-tight text-tagline-3 text-background-13/50 max-w-[150px] font-normal"
                >
                  Full suite access for growing businesses.
                </p>
              </div>

              <h4 className="font-inter-tight text-it-heading-4 h-10.5 font-normal text-black">
                <span className="text-background-13/30" aria-hidden="true">$</span><span>149</span><span className="text-it-heading-6 text-background-13/30">/mo</span>
              </h4>

              {/* list */}
              <ul className="space-y-2" aria-label="Pro plan features">
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">120 minutes of voiceover per month</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">2,000+ premium voices in 80+ languages</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Background music & emotion control</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Commercial usage rights</span>
                </li>
              </ul>

              <div className="w-full">
                <LinkPrimaryV2 buttonText="Start free" href="/contact.html" className="bg-background-4" />
              </div>
            </div>

            {/* card three */}
            <div
              data-ns-animate
              data-delay="0.4"
              className="flex h-[550px] w-full max-w-[425px] flex-col items-start justify-between rounded-3xl bg-white p-8"
            >
              <div className="space-y-1">
                <h3 className="font-sora text-sora-heading-4 text-background-13/80 font-normal">Enterprise</h3>
                <p className="font-inter-tight text-tagline-3 text-background-13/50 font-normal">
                  Custom Pricing <br />Tailored deployment and hands-on support.
                </p>
              </div>

              <h4 className="font-inter-tight text-it-heading-4 h-10.5 font-normal text-black">
                <span className="text-background-13/30" aria-hidden="true">$</span><span>179</span><span className="text-it-heading-6 text-background-13/30">/mo</span>
              </h4>

              {/* list */}
              <ul className="space-y-2" aria-label="Enterprise plan features">
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">600+ minutes monthly</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Voice cloning (1 voice)</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">API access</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">HD video & audio exports (MP4/MP3)</span>
                </li>
                <li className="flex items-center justify-start gap-x-3">
                  <span aria-hidden="true"><CheckIcon /></span>
                  <span className="text-background-13/60 font-inter-tight text-tagline-3 font-normal">Priority support</span>
                </li>
              </ul>

              <div className="w-full">
                <PricingButton buttonText="Start free" href="/contact.html" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
