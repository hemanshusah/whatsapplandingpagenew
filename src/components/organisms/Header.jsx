import React from 'react';
import Icon from '../atoms/Icons';
import Logo from '../atoms/Logo';
import Button from '../atoms/Button';
import DropdownNavLink from '../molecules/DropdownNavLink';

// Links configurations for the dropdowns
const companyLinks = [
  { href: "/about.html", icon: "about", title: "About Us", description: "See how others are using Nexsas" },
  { href: "/team.html", icon: "team", title: "Our Team", description: "Dynamic content solutions" },
  { href: "/career.html", icon: "career", title: "Career", description: "Join our team" },
  { href: "/testimonial.html", icon: "testimonials", title: "Testimonials", description: "What our customers say about us" },
];

const platformOverviewLinks = [
  { href: "/whatsapp.html", title: "Whatsapp Tool" },
  { href: "/features.html", title: "Features & Capabilities" },
  { href: "/process.html", title: "Process & Workflow" },
];

const platformIntegrationLinksCol1 = [
  { href: "/pricing.html", icon: "pricing", title: "Pricing" },
  { href: "/integration.html", icon: "hrpayroll", title: "HR & Payroll" },
  { href: "/support.html", icon: "support", title: "Customer Support" },
];

const platformIntegrationLinksCol2 = [
  { href: "/analytics.html", icon: "analytics", title: "Analytics & Reporting" },
  { href: "/whitepaper.html", icon: "whitepaper", title: "Whitepaper & Reports" },
  { href: "/integration.html", icon: "integrationsall", title: "Explore All Integrations" },
];

const resourcesLinks = [
  { href: "/faq.html", icon: "faq", title: "FAQ" },
  { href: "/support.html", icon: "supportdetail", title: "Support" },
  { href: "/contact.html", icon: "contact", title: "Contact" },
];

const plansSupportCol1 = [
  { href: "/login.html", icon: "login", title: "Login", description: "Log into your dashboard" },
  { href: "/signup.html", icon: "signup", title: "Create Account", description: "Create your free account" },
  { href: "/referral-program.html", icon: "referral", title: "Referral Program", description: "Share and earn together" },
  { href: "/affiliates.html", icon: "affiliate", title: "Affiliate Program", description: "Earn commissions as partner" },
  { href: "/affiliate-policy.html", icon: "affiliatepolicy", title: "Affiliate Policy", description: "Understand our policies" },
];

const plansSupportCol2 = [
  { href: "/terms-conditions.html", icon: "terms", title: "Terms & Conditions" },
  { href: "/privacy-policy.html", icon: "terms", title: "Privacy Policy" },
  { href: "/refund-policy.html", icon: "terms", title: "Refund Policy" },
  { href: "/gdpr.html", icon: "terms", title: "GDPR Compliance" },
];

export default function Header() {
  return (
    <>
      {/* 1. TOP ANNOUNCEMENT BANNER */}
      <div
        className="px-5 py-1.5 flex items-center justify-center text-white relative z-[100] text-center"
        style={{ backgroundColor: '#2563eb' }}
      >
        <div className="flex items-center gap-4">
          <figure className="max-[400px]:pt-0.5 size-9">
            <img src="/images/shared/logo.svg" alt="Top Blue Nav" style={{ filter: 'brightness(0) invert(1)' }} />
          </figure>
          <figcaption
            className="text-white text-[10px] font-inter-tight md:text-tagline-2 font-normal leading-[150%]"
          >
            Register For Early Success
          </figcaption>
        </div>
      </div>

      {/* 2. DESKTOP/MOBILE HEADER */}
      <header>
        <div
          className="header-one lp:!max-w-[1290px] has-top-nav fixed top-13.5 left-1/2 z-50 mx-auto flex w-full max-w-[350px] -translate-x-1/2 items-center justify-between rounded-full bg-white px-2.5 py-2.5 opacity-0 backdrop-blur-[25px] min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] xl:py-0"
          data-ns-animate
          data-direction="up"
          data-offset="100"
        >
          {/* Logo */}
          <div>
            <a href="/">
              <span className="sr-only">Home</span>
              <Logo />
            </a>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center xl:flex">
            <ul className="flex items-center">

              {/* COMPANY MEGA MENU */}
              <li
                className="nav-item relative cursor-pointer py-2.5"
                data-menu="company-mega-menu-v2"
              >
                <a
                  href="#"
                  className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                >
                  <span>Company</span>
                  <span className="nav-arrow block origin-center translate-y-px transition-all duration-300">
                    <Icon name="chevronDown" />
                  </span>
                </a>
                <div>
                  <div className="dropdown-menu-bridge pointer-events-none fixed top-full left-1/2 z-40 h-3 w-full -translate-x-1/2 bg-transparent opacity-0 lg:w-[946px]"></div>
                  <div
                    id="company-mega-menu-v2"
                    className="dropdown-menu dark:bg-background-6 border-stroke-1 pointer-events-none fixed top-full left-1/2 z-50 mt-2 flex w-full -translate-x-1/2 items-start gap-y-6 rounded-[20px] border bg-white p-4 opacity-0 transition-all duration-300 md:gap-x-6 lg:w-[946px] dark:border-white/10"
                  >
                    <div className="flex-1 space-y-3">
                      <ul className="space-y-2">
                        {companyLinks.slice(0, 4).map((link, idx) => (
                          <DropdownNavLink key={idx} {...link} />
                        ))}
                      </ul>
                    </div>
                    <div className="flex-1 space-y-3">
                      <ul className="space-y-2">
                        {companyLinks.slice(4, 8).map((link, idx) => (
                          <DropdownNavLink key={idx} {...link} />
                        ))}
                      </ul>
                    </div>
                    <div className="flex-1">
                      <div className="space-y-3">
                        <ul className="space-y-2">
                          {companyLinks.slice(8).map((link, idx) => (
                            <DropdownNavLink key={idx} {...link} />
                          ))}
                        </ul>
                      </div>
                      <p className="text-tagline-2 text-secondary/60 dark:text-accent/60 p-3 font-medium">What’s new</p>
                      <div>
                        <figure className="group relative min-h-[166px] w-full max-w-full overflow-hidden rounded-[14px]">
                          <img
                            src="/images/ns-img-422.jpg"
                            alt="What’s new"
                            className="h-full w-full rounded-[14px] object-cover"
                          />
                          <div className="absolute top-3 bottom-3 left-3 w-full space-y-5 p-2">
                            <div>
                              <p className="text-tagline-1 text-secondary font-normal">Product updates</p>
                              <p className="text-tagline-2 text-secondary/60 w-full max-w-[169px] font-normal">
                                Stay ahead with the latest features and improvements.
                              </p>
                            </div>
                            <a
                              href="/documentation.html"
                              className="group-hover:bg-primary-500 group bg-secondary relative flex h-9.5 w-16 items-center justify-center space-y-5 overflow-hidden rounded-[40px] px-5 py-2 ring-[6px] ring-white transition-all duration-500 ease-in-out"
                            >
                              <figure className="relative size-6 items-center justify-center overflow-hidden">
                                <img
                                  src="/images/icons/new-arrow-white.svg"
                                  alt="new-arrow"
                                  className="absolute inset-0 size-full -translate-x-6 object-cover transition-transform duration-400 ease-in-out group-hover:translate-x-1"
                                />
                                <img
                                  src="/images/icons/new-arrow-white.svg"
                                  alt="new-arrow"
                                  className="size-full object-cover transition-transform duration-400 ease-in-out group-hover:translate-x-6"
                                />
                              </figure>
                            </a>
                          </div>
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* PLATFORM MEGA MENU */}
              <li
                className="nav-item relative cursor-pointer py-2.5"
                data-menu="platform-mega-menu-v2"
              >
                <a
                  href="#"
                  className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                >
                  <span>Products</span>
                  <span className="nav-arrow block origin-center translate-y-px transition-all duration-300">
                    <Icon name="chevronDown" />
                  </span>
                </a>
                <div>
                  <div className="dropdown-menu-bridge fixed left-1/2 -translate-x-1/2 top-full w-full h-3 z-40 lg:w-[1290px] pointer-events-none bg-transparent opacity-0"></div>
                  <div
                    id="platform-mega-menu-v2"
                    className="dropdown-menu fixed left-1/2 -translate-x-1/2 top-full mt-2 pointer-events-none transition-all duration-300 opacity-0 lg:w-[1290px] w-full bg-white dark:bg-background-6 z-50 rounded-[20px] p-4 border border-stroke-1 dark:border-white/10"
                  >
                    <div className="grid grid-cols-12 items-start md:gap-x-6 gap-y-6">
                      <div className="col-span-12 lg:col-span-6 grid grid-cols-12 gap-x-6">
                        <div className="col-span-12 xl:col-span-6">
                          <div>
                            <p className="text-tagline-2 font-medium text-secondary/60 dark:text-accent/60 p-3">Overview</p>
                            <ul>
                              {platformOverviewLinks.map((link, idx) => (
                                <li key={idx}>
                                  <a href={link.href} className="relative block group p-3">
                                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-background-3 dark:bg-background-7 opacity-0 group-hover:opacity-100 rounded-[10px] z-0 transition-all duration-400"></div>
                                    <span className="text-tagline-1 font-normal text-secondary dark:text-accent relative z-10">{link.title}</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="col-span-12 xl:col-span-6">
                          <div>
                            <p className="text-tagline-2 font-medium text-secondary/60 dark:text-accent/60 p-3">Integrations</p>
                            <ul>
                              {platformIntegrationLinksCol1.map((link, idx) => (
                                <DropdownNavLink key={idx} {...link} />
                              ))}
                              {platformIntegrationLinksCol2.map((link, idx) => (
                                <DropdownNavLink key={idx} {...link} />
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Right column showcase article cards */}
                      <div className="col-span-12 lg:col-span-6 grid grid-cols-12 gap-x-6">
                        <div className="col-span-12 xl:col-span-6">
                          <a href="/whatsapp.html" className="block">
                            <article className="p-3 border border-stroke-1 dark:border-background-7 rounded-2xl space-y-3 group">
                              <figure className="rounded-lg overflow-hidden">
                                <img
                                  src="/images/ns-img-6.png"
                                  alt="Whatsapp Tool"
                                  className="w-full h-40 object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                />
                              </figure>
                              <div className="space-y-14">
                                <div>
                                  <p className="text-heading-6 font-normal text-secondary dark:text-accent">Whatsapp Tool</p>
                                  <p className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60">
                                    The ultimate WhatsApp marketing <br /> tool for businesses.
                                  </p>
                                </div>
                                <div>
                                  <a
                                    href="/whatsapp.html"
                                    className="bg-secondary group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12 dark:ring-background-7 rounded-full w-16 relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                  >
                                    <figure className="size-6 relative items-center justify-center overflow-hidden">
                                      <img
                                        src="/images/icons/new-arrow-white.svg"
                                        alt="new-arrow"
                                        className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                      />
                                      <img
                                        src="/images/icons/new-arrow-white.svg"
                                        alt="new-arrow"
                                        className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                      />
                                    </figure>
                                  </a>
                                </div>
                              </div>
                            </article>
                          </a>
                        </div>
                        <div className="col-span-12 xl:col-span-6">
                          <a href="/blog-details.html" className="block">
                            <article className="p-3 border border-stroke-1 dark:border-background-7 rounded-2xl space-y-3 group">
                              <figure className="rounded-lg overflow-hidden">
                                <img
                                  src="/images/ns-img-425.jpg"
                                  alt="Featured"
                                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                />
                              </figure>
                              <div className="space-y-14">
                                <div>
                                  <p className="text-heading-6 font-normal text-secondary dark:text-accent">Combine Unified</p>
                                  <p className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60">
                                    One API. Countless product <br /> integrations.
                                  </p>
                                </div>
                                <div>
                                  <a
                                    href="/blog-details.html"
                                    className="bg-secondary group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12 dark:ring-background-7 rounded-full w-16 relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                  >
                                    <figure className="size-6 relative items-center justify-center overflow-hidden">
                                      <img
                                        src="/images/icons/new-arrow-white.svg"
                                        alt="new-arrow"
                                        className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                      />
                                      <img
                                        src="/images/icons/new-arrow-white.svg"
                                        alt="new-arrow"
                                        className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                      />
                                    </figure>
                                  </a>
                                </div>
                              </div>
                            </article>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>



              {/* PLANS & SUPPORT MEGA MENU */}
              <li
                className="nav-item relative cursor-pointer py-2.5"
                data-menu="product-mega-menu"
              >
                <a
                  href="#"
                  className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                >
                  <span>Plans & Support</span>
                  <span className="nav-arrow block origin-center translate-y-px transition-all duration-300">
                    <Icon name="chevronDown" />
                  </span>
                </a>
                <div>
                  <div className="dropdown-menu-bridge fixed left-1/2 -translate-x-1/2 top-full w-full h-3 z-40 min-w-[952px] pointer-events-none bg-transparent opacity-0"></div>
                  <div
                    id="product-mega-menu"
                    className="dropdown-menu fixed left-1/2 -translate-x-1/2 top-full mt-2 pointer-events-none transition-all duration-300 opacity-0 md:w-[952px] w-full bg-white dark:bg-background-6 z-50 rounded-[20px] p-4 border border-stroke-1 dark:border-background-7 space-y-6"
                  >
                    <div className="flex items-start md:gap-x-6 gap-y-6">
                      <ul className="space-y-2 flex-1">
                        {plansSupportCol1.map((link, idx) => (
                          <DropdownNavLink key={idx} {...link} />
                        ))}
                      </ul>
                      <ul className="space-y-2 flex-1">
                        {plansSupportCol2.map((link, idx) => (
                          <DropdownNavLink key={idx} {...link} />
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden items-center gap-2.5 xl:flex">
            <Button href="/signup.html" variant="primary">
              Early Access
            </Button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="block xl:hidden">
            <button
              className="nav-hamburger bg-background-4 dark:bg-background-6 flex size-12 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full"
            >
              <span className="sr-only">Menu</span>
              <span className="bg-stroke-9 dark:bg-stroke-1 block h-0.5 w-6"></span>
              <span className="bg-stroke-9 dark:bg-stroke-1 block h-0.5 w-6"></span>
              <span className="bg-stroke-9 dark:bg-stroke-1 block h-0.5 w-6"></span>
            </button>
          </div>
        </div>

        {/* 3. MOBILE MENU DRAWER (ASIDE SIDEBAR) */}
        <aside
          className="sidebar dark:bg-background-7 scroll-bar fixed top-0 right-0 z-[999] h-screen w-full translate-x-full bg-white transition-all duration-300 sm:w-1/2 xl:hidden"
        >
          <div className="space-y-4 p-5 sm:p-8 lg:p-9">
            <div className="flex items-center justify-between">
              <a href="/">
                <span className="sr-only">Home</span>
                <figure className="max-w-[44px]">
                  <img src="/images/shared/logo.svg" alt="Nexsas" className="block w-full dark:hidden" />
                  <img src="/images/shared/logo-dark.svg" alt="Nexsas" className="hidden w-full dark:block" />
                </figure>
              </a>
              <button
                className="nav-hamburger-close bg-background-4 dark:bg-background-9 relative flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full"
              >
                <span className="sr-only">Close Menu</span>
                <span className="bg-stroke-9/60 dark:bg-stroke-1 absolute block h-0.5 w-4 rotate-45"></span>
                <span className="bg-stroke-9/60 dark:bg-stroke-1 absolute block h-0.5 w-4 -rotate-45"></span>
              </button>
            </div>

            {/* Mobile Menu List with Accordions */}
            <div className="scroll-bar h-[85vh] w-full overflow-x-hidden overflow-y-auto pb-10">
              <ul>
                {/* Mobile: Home dropdown */}
                <li className="relative space-y-0">
                  <button
                    className="sub-menu text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left flex items-center justify-between cursor-pointer"
                  >
                    <span>Home</span>
                    <span className="sub-menu-arrow transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 12L12 8L8 4" className="stroke-secondary dark:stroke-accent" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="hidden ml-3.5 transition-all duration-300 w-full bg-white dark:bg-background-7 overflow-y-auto">
                    <ul>
                      <li>
                        <a href="/index.html" className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left block">
                          AI Applications
                        </a>
                      </li>
                    </ul>
                  </div>
                </li>

                {/* Mobile: Company dropdown */}
                <li className="relative space-y-0">
                  <button
                    className="sub-menu text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left flex items-center justify-between cursor-pointer"
                  >
                    <span>Company</span>
                    <span className="sub-menu-arrow transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 12L12 8L8 4" className="stroke-secondary dark:stroke-accent" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="hidden ml-3.5 transition-all duration-300 w-full bg-white dark:bg-background-7 overflow-y-auto">
                    <ul>
                      {companyLinks.map((link, idx) => (
                        <li key={idx}>
                          <a href={link.href} className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left block">
                            {link.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>

                {/* Mobile: Platform dropdown */}
                <li className="relative space-y-0">
                  <button
                    className="sub-menu text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left flex items-center justify-between cursor-pointer"
                  >
                    <span>Products</span>
                    <span className="sub-menu-arrow transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 12L12 8L8 4" className="stroke-secondary dark:stroke-accent" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="hidden ml-3.5 transition-all duration-300 w-full bg-white dark:bg-background-7 overflow-y-auto">
                    <ul>
                      {platformOverviewLinks.map((link, idx) => (
                        <li key={idx}>
                          <a href={link.href} className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left block">
                            {link.title}
                          </a>
                        </li>
                      ))}
                      {platformIntegrationLinksCol1.concat(platformIntegrationLinksCol2).map((link, idx) => (
                        <li key={idx}>
                          <a href={link.href} className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left block">
                            {link.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>



                {/* Mobile: Plans & Support dropdown */}
                <li className="relative space-y-0">
                  <button
                    className="sub-menu text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 w-full text-left flex items-center justify-between cursor-pointer"
                  >
                    <span>Plans & Support</span>
                    <span className="sub-menu-arrow transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 12L12 8L8 4" className="stroke-secondary dark:stroke-accent" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="hidden ml-3.5 transition-all duration-300 w-full bg-white dark:bg-background-7 overflow-y-auto">
                    <ul>
                      {plansSupportCol1.concat(plansSupportCol2).map((link, idx) => (
                        <li key={idx}>
                          <a href={link.href} className="text-tagline-1 font-normal text-secondary/60 dark:text-accent/60 transition-all duration-200 py-3 border-b border-stroke-4 dark:border-stroke-6 w-full text-left block">
                            {link.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </header>
    </>
  );
}
