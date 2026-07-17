import React from 'react';

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about.html" },
      { label: "Career", href: "/career.html" },
      { label: "Contact us", href: "/contact.html" },
    ]
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq.html" },
      { label: "Documentation", href: "/documentation.html" },
      { label: "Tutorial", href: "/tutorial.html" },
      { label: "Support", href: "/support.html" },
    ]
  },
  {
    title: "Legal Policies",
    links: [
      { label: "Terms & Conditions", href: "/terms-conditions.html" },
      { label: "Privacy Policy", href: "/privacy-policy.html" },
      { label: "Refund Policy", href: "/refund-policy.html" },
      { label: "GDPR Compliance", href: "/gdpr.html" },
    ]
  }
];

export default function Footer() {
  return (
    <footer className="footer footer-three dark:bg-background-8 bg-background-2 relative overflow-hidden">
      <div className="main-container">

        {/* Background gradient decorative image */}
        <figure
          data-ns-animate
          data-delay="0.7"
          data-offset="100"
          data-direction="right"
          className="pointer-events-none absolute top-[-237px] right-[-321px] block size-[600px] rotate-[-38deg] overflow-hidden select-none md:top-[-485px] md:right-[-693px] md:size-[1220px]"
        >
          <img src="/images/ns-img-524.png" alt="gradient-img" className="h-full w-full object-cover" />
        </figure>

        <div
          className="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-16 pb-16 lg:gap-x-8 xl:gap-x-0 xl:pt-[100px]"
        >
          {/* Logo & Description & Socials */}
          <div className="col-span-12 lg:col-span-4">
            <div data-ns-animate data-delay="0.3" className="xl:max-w-[306px]">
              <figure>
                <img src="/images/shared/main-logo.svg" className="dark:hidden" alt="Nexsas" />
                <img src="/images/shared/dark-logo.svg" className="hidden dark:block" alt="Nexsas" />
              </figure>
              <p className="text-secondary dark:text-accent mt-4 mb-7 font-normal">
                Turpis tortor nunc sed amet et faucibus vitae morbi congue sed id mauris.
              </p>

              {/* Social Media Links */}
              <div className="flex items-center gap-3">
                <a href="#" className="footer-social-link" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="7" height="16" viewBox="0 0 7 16" fill="none">
                    <path
                      d="M2.25 15C2.25 15.4142 2.58579 15.75 3 15.75C3.41421 15.75 3.75 15.4142 3.75 15H2.25ZM3.75 7C3.75 6.58579 3.41421 6.25 3 6.25C2.58579 6.25 2.25 6.58579 2.25 7H3.75ZM6 1.75C6.41421 1.75 6.75 1.41421 6.75 1C6.75 0.585786 6.41421 0.25 6 0.25V1.75ZM3 4H2.25H3ZM2.25 7C2.25 7.41421 2.58579 7.75 3 7.75C3.41421 7.75 3.75 7.41421 3.75 7H2.25ZM3 6.25C2.58579 6.25 2.25 6.58579 2.25 7C2.25 7.41421 2.58579 7.75 3 7.75V6.25ZM5 7.75C5.41421 7.75 5.75 7.41421 5.75 7C5.75 6.58579 5.41421 6.25 5 6.25V7.75ZM3 7.75C3.41421 7.75 3.75 7.41421 3.75 7C3.75 6.58579 3.41421 6.25 3 6.25V7.75ZM1 6.25C0.585786 6.25 0.25 6.58579 0.25 7C0.25 7.41421 0.585786 7.75 1 7.75V6.25ZM3 15H3.75V7H3H2.25V15H3ZM6 1V0.25C3.92893 0.25 2.25 1.92893 2.25 4H3H3.75C3.75 2.75736 4.75736 1.75 6 1.75V1ZM3 4H2.25V7H3H3.75V4H3ZM3 7V7.75H5V7V6.25H3V7ZM3 7V6.25H1V7V7.75H3V7Z"
                      className="fill-secondary dark:fill-accent"
                    />
                  </svg>
                </a>
                <div className="bg-stroke-1 dark:bg-stroke-8 h-5 w-px"></div>

                <a href="#" className="footer-social-link" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M11 1H5C2.79086 1 1 2.79086 1 5V11C1 13.2091 2.79086 15 5 15H11C13.2091 15 15 13.2091 15 11V5C15 2.79086 13.2091 1 11 1Z"
                      className="stroke-secondary dark:stroke-accent"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M8 11C6.34315 11 5 9.65685 5 8C5 6.34315 6.34315 5 8 5C9.65685 5 11 6.34315 11 8C11 8.79565 10.6839 9.55871 10.1213 10.1213C9.55871 10.6839 8.79565 11 8 11Z"
                      className="stroke-secondary dark:stroke-accent"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="11"
                      y="5"
                      width="2"
                      height="2"
                      rx="1"
                      transform="rotate(-90 11 5)"
                      className="fill-secondary dark:fill-accent"
                    />
                  </svg>
                </a>
                <div className="bg-stroke-1 dark:bg-stroke-8 h-5 w-px"></div>

                <a href="#" className="footer-social-link" aria-label="Youtube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="16" viewBox="0 0 22 16" fill="none">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16.668 15.0028C18.9724 15.0867 20.91 13.29 21 10.9858V5.01982C20.91 2.71569 18.9724 0.918929 16.668 1.00282H5.332C3.02763 0.918929 1.08998 2.71569 1 5.01982V10.9858C1.08998 13.29 3.02763 15.0867 5.332 15.0028H16.668Z"
                      className="stroke-secondary dark:stroke-accent"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 5L14 8L9 11V5Z"
                      className="fill-secondary dark:fill-accent"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Link columns grid */}
          <div className="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 lg:col-span-8">
            {footerLinks.map((col, idx) => (
              <div key={idx} className="col-span-12 md:col-span-4">
                <div data-ns-animate data-delay={`0.${4 + idx}`} className="space-y-8">
                  <p className="sm:text-heading-6 text-tagline-1 text-secondary dark:text-accent font-normal">
                    {col.title}
                  </p>
                  <ul className="space-y-5">
                    {col.links.map((link, lIdx) => (
                      <li key={lIdx}>
                        <a href={link.href} className="footer-link-v2">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="relative overflow-hidden pt-6 pb-[60px] text-center">
          <div className="footer-divider bg-stroke-2 dark:bg-accent/5 absolute top-0 right-0 left-0 mx-auto h-px w-0 origin-center"></div>
          <p
            data-ns-animate
            data-delay="0.7"
            data-offset="10"
            data-start="top 105%"
            className="text-secondary dark:text-accent/60 font-normal"
          >
            Copyright &copy; Nexsas – smart application for modern business
          </p>
        </div>
      </div>
    </footer>
  );
}
