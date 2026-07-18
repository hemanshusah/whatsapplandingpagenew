import React from 'react';

export function LinkPrimary({ buttonText, href, className = "", buttonClass = "" }) {
  return (
    <a href={href} className={`${className} inline-block`} aria-label="Learn more">
      <div className={`bg-background-4 group button ${buttonClass} font-ibm-plex-mono text-tagline-2 text-background-11 button-inner flex h-13 w-full cursor-pointer items-center rounded-2xl p-1 font-normal first-letter:uppercase`}>
        <div className="button-icon relative z-20 h-11 w-15 overflow-hidden rounded-[13px]" aria-hidden="true">
          <div className="absolute inset-0 z-10 overflow-hidden bg-linear-to-r from-[#ffffff00] from-0% to-[#000000] to-100% transition-all duration-700 ease-in-out" aria-hidden="true">
            <div className="bg-opai-purple absolute inset-0 z-20 flex size-full items-center justify-center overflow-hidden" style={{ boxShadow: '0 3px 10px 0 rgba(255, 255, 255, 0.4) inset' }}>
              <span className="flex size-6 items-center justify-center" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" className="size-[14px] fill-white/80">
                  <path d="M6 0H8V2H6V0Z" />
                  <path d="M0 0H2V2H0V0Z" />
                  <path d="M9 3H11V5H9V3Z" />
                  <path d="M3 3H5V5H3V3Z" />
                  <path d="M12 6H14V8H12V6Z" />
                  <path d="M6 6H8V8H6V6Z" />
                  <path d="M9 9H11V11H9V9Z" />
                  <path d="M3 9H5V11H3V9Z" />
                  <path d="M6 12H8V14H6V12Z" />
                  <path d="M0 12H2V14H0V12Z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
        <span className="button-text shrink-0 stroke-0 px-4" aria-hidden="true">{buttonText}</span>
      </div>
    </a>
  );
}

export function LinkPrimaryV2({ buttonText, href, className = "bg-background-13", buttonClass = "" }) {
  return (
    <a href={href} className="group w-full block" aria-label="Learn more">
      <div className={`${className} ${buttonClass} group relative flex h-[52px] w-full cursor-pointer items-center justify-center rounded-2xl p-1`}>
        <div className="absolute left-[1%] z-20 h-11 w-15 overflow-hidden rounded-[13px] transition-[left] duration-700 ease-in-out group-hover:left-[80%] max-[376px]:group-hover:left-[75%] md:group-hover:left-[82%] lg:group-hover:left-[74%] xl:group-hover:left-[82%] lg:group-hover:!left-[82%]" aria-hidden="true">
          <div className="size-full rounded-[13px] bg-linear-to-r from-[#ffffff00] from-0% to-[#000000] to-100%" aria-hidden="true">
            <div className="bg-opai-purple relative z-10 flex size-full items-center justify-center rounded-[13px]" style={{ boxShadow: '0 3px 10px 0 rgba(255, 255, 255, 0.4) inset' }}>
              <span className="flex size-6 items-center justify-center p-[5px]" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" className="size-[14px] fill-white/80">
                  <path d="M6 0H8V2H6V0Z" />
                  <path d="M0 0H2V2H0V0Z" />
                  <path d="M9 3H11V5H9V3Z" />
                  <path d="M3 3H5V5H3V3Z" />
                  <path d="M12 6H14V8H12V6Z" />
                  <path d="M6 6H8V8H6V6Z" />
                  <path d="M9 9H11V11H9V9Z" />
                  <path d="M3 9H5V11H3V9Z" />
                  <path d="M6 12H8V14H6V12Z" />
                  <path d="M0 12H2V14H0V12Z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
        <span className="font-ibm-plex-mono text-tagline-2 text-background-11 absolute left-1/2 shrink-0 -translate-x-1/2 stroke-0 px-4 text-center font-normal text-nowrap transition-[left] duration-700 ease-in-out group-hover:left-[20%] first-letter:uppercase max-[376px]:group-hover:left-[25%] lg:group-hover:left-[25%] xl:group-hover:!left-[20%] lg:group-hover:!left-[20%]">
          {buttonText}
        </span>
      </div>
    </a>
  );
}

export function PricingButton({ buttonText, href }) {
  return (
    <a href={href} className="w-full block">
      <div className="group h-[52px] cursor-pointer overflow-hidden rounded-2xl text-center">
        <div className="bg-background-10 font-ibm-plex-mono text-tagline-2 text-background-6 flex w-full cursor-pointer flex-nowrap items-center justify-center gap-x-2.5 rounded-2xl px-6 py-[13px] font-normal lowercase">
          <span className="shrink-0 first-letter:uppercase">{buttonText}</span>
          <div className="relative top-[1.5px] flex size-6 items-center justify-center overflow-hidden">
            <span className="absolute flex translate-x-0 items-center justify-center opacity-100 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-6 group-hover:opacity-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M6.75 13.5L11.25 9L6.75 4.5" stroke="#0D1017" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="absolute flex -translate-x-6 items-center justify-center opacity-0 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-0 group-hover:opacity-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M6.75 13.5L11.25 9L6.75 4.5" stroke="#0D1017" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
