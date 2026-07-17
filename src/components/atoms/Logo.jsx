import React from 'react';

export default function Logo({ className = '', ...props }) {
  return (
    <div className={`flex items-center ${className}`} {...props}>
      {/* Desktop Main Logo */}
      <figure className="hidden lg:block lg:max-w-[198px]">
        <img
          src="/images/shared/main-logo.svg"
          alt="Nexsas"
          className="dark:invert"
        />
      </figure>
      
      {/* Mobile/Tablet Logo (Light/Dark Switcher) */}
      <figure className="block max-w-[44px] lg:hidden">
        <img
          src="/images/shared/logo.svg"
          alt="Nexsas"
          className="block w-full dark:hidden"
        />
        <img
          src="/images/shared/logo-dark.svg"
          alt="Nexsas"
          className="hidden w-full dark:block"
        />
      </figure>
    </div>
  );
}
