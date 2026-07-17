import React from 'react';

export default function TeamMemberCard({
  image,
  name,
  role = 'New York',
  detailUrl = '/team-details.html',
  facebook = '#',
  instagram = '#',
  youtube = '#',
  linkedin = '#',
  dribbble,
  behance,
  className = '',
  ...props
}) {
  return (
    <div
      className={`col-span-12 sm:col-span-6 lg:col-span-4 ${className}`}
      {...props}
    >
      <div
        className="relative z-10 group bg-white dark:bg-background-9 rounded-[20px] overflow-hidden p-3"
      >
        <figure className="lg:max-w-[408px] mx-auto overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover bg-background-1 rounded-2xl dark:bg-background-5"
          />
        </figure>
        <div
          className="max-w-[384px] w-[calc(100%-44px)] shadow-1 rounded-xl absolute z-20 bottom-7 sm:bottom-5 left-1/2 -translate-x-1/2 mx-auto p-6 bg-white dark:bg-background-9 space-y-3 cursor-pointer lg:opacity-0 lg:translate-y-[30%] lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:scale-[90%] lg:group-hover:scale-100 transition-all duration-[400ms] ease-team-ease-1"
        >
          <div className="text-center">
            <h3
              className="text-heading-5 font-normal text-secondary dark:text-accent"
            >
              <a href={detailUrl}> {name} </a>
            </h3>
            <p
              className="text-tagline-2 font-normal text-secondary/40 dark:text-accent/40"
            >
              {role}
            </p>
          </div>
          
          <div
            className="flex items-center justify-center gap-3 lg:opacity-0 lg:group-hover:opacity-100 lg:scale-75 lg:group-hover:scale-100 transition-all duration-[400ms] ease-team-ease-1"
          >
            {/* Facebook */}
            {facebook && (
              <a href={facebook} className="group/social-link" aria-label={`${name}'s Facebook`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="7" height="16" viewBox="0 0 7 16" fill="none">
                  <path
                    d="M2.25 15C2.25 15.4142 2.58579 15.75 3 15.75C3.41421 15.75 3.75 15.4142 3.75 15H2.25ZM3.75 7C3.75 6.58579 3.41421 6.25 3 6.25C2.58579 6.25 2.25 6.58579 2.25 7H3.75ZM6 1.75C6.41421 1.75 6.75 1.41421 6.75 1C6.75 0.585786 6.41421 0.25 6 0.25V1.75ZM3 4H2.25H3ZM2.25 7C2.25 7.41421 2.58579 7.75 3 7.75C3.41421 7.75 3.75 7.41421 3.75 7H2.25ZM3 6.25C2.58579 6.25 2.25 6.58579 2.25 7C2.25 7.41421 2.58579 7.75 3 7.75V6.25ZM5 7.75C5.41421 7.75 5.75 7.41421 5.75 7C5.75 6.58579 5.41421 6.25 5 6.25V7.75ZM3 7.75C3.41421 7.75 3.75 7.41421 3.75 7C3.75 6.58579 3.41421 6.25 3 6.25V7.75ZM1 6.25C0.585786 6.25 0.25 6.58579 0.25 7C0.25 7.41421 0.585786 7.75 1 7.75V6.25ZM3 15H3.75V7H3H2.25V15H3ZM6 1V0.25C3.92893 0.25 2.25 1.92893 2.25 4H3H3.75C3.75 2.75736 4.75736 1.75 6 1.75V1ZM3 4H2.25V7H3H3.75V4H3ZM3 7V7.75H5V7V6.25H3V7ZM3 7V6.25H1V7V7.75H3V7Z"
                    className="fill-secondary/40 dark:fill-accent/40 group-hover/social-link:fill-secondary dark:group-hover/social-link:fill-accent transition-colors duration-300 ease-team-ease-1"
                  />
                </svg>
              </a>
            )}
            
            {facebook && instagram && <div className="h-[22px] w-px bg-stroke-1 dark:bg-accent/10" />}

            {/* Instagram */}
            {instagram && (
              <a href={instagram} className="group/social-link" aria-label={`${name}'s Instagram`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M11 1H5C2.79086 1 1 2.79086 1 5V11C1 13.2091 2.79086 15 5 15H11C13.2091 15 15 13.2091 15 11V5C15 2.79086 13.2091 1 11 1Z"
                    className="stroke-secondary/40 dark:stroke-accent/40 group-hover/social-link:stroke-secondary dark:group-hover/social-link:stroke-accent transition-colors duration-300 ease-team-ease-1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8 11C6.34315 11 5 9.65685 5 8C5 6.34315 6.34315 5 8 5C9.65685 5 11 6.34315 11 8C11 8.79565 10.6839 9.55871 10.1213 10.1213C9.55871 10.6839 8.79565 11 8 11Z"
                    className="stroke-secondary/40 dark:stroke-accent/40 group-hover/social-link:stroke-secondary dark:group-hover/social-link:stroke-accent transition-colors duration-300 ease-team-ease-1"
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
                    className="fill-secondary/40 dark:fill-accent/40 group-hover/social-link:fill-secondary dark:group-hover/social-link:fill-accent transition-colors duration-300 ease-team-ease-1"
                  />
                </svg>
              </a>
            )}

            {instagram && (youtube || dribbble) && <div className="h-[22px] w-px bg-stroke-1 dark:bg-accent/10" />}

            {/* Youtube */}
            {youtube && (
              <a href={youtube} className="group/social-link" aria-label={`${name}'s Youtube`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M16.668 15.0028C18.9724 15.0867 20.91 13.29 21 10.9858V5.01982C20.91 2.71569 18.9724 0.918929 16.668 1.00282H5.332C3.02763 0.918929 1.08998 2.71569 1 5.01982V10.9858C1.08998 13.29 3.02763 15.0867 5.332 15.0028H16.668Z"
                    className="stroke-secondary/40 dark:stroke-accent/40 group-hover/social-link:stroke-secondary dark:group-hover/social-link:stroke-accent transition-colors duration-300 ease-team-ease-1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.508 5.17711L13.669 7.32511C13.8738 7.44468 13.9997 7.66398 13.9997 7.90111C13.9997 8.13824 13.8738 8.35754 13.669 8.47711L10.508 10.8271C9.908 11.2341 9 10.2511 9 10.2511V5.75111C9 5.11811 9.909 4.77011 10.508 5.17711Z"
                    className="stroke-secondary/40 dark:stroke-accent/40 group-hover/social-link:stroke-secondary dark:group-hover/social-link:stroke-accent transition-colors duration-300 ease-team-ease-1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}

            {/* Dribbble */}
            {dribbble && (
              <a href={dribbble} className="group/social-link" aria-label={`${name}'s Dribbble`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M9.81146 14.7617C6.69789 15.5957 3.41731 14.1957 1.86521 11.3707C0.313116 8.54567 0.890795 5.02595 3.26447 2.84524C5.63814 0.66452 9.19411 0.386619 11.8777 2.1721C14.5614 3.95759 15.6788 7.34483 14.5845 10.3767C13.8079 12.532 12.0248 14.1702 9.81146 14.7617Z"
                    className="stroke-secondary/40 dark:stroke-accent/40 group-hover/social-link:stroke-secondary dark:group-hover/social-link:stroke-accent transition-colors duration-300 ease-team-ease-1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}

            {((youtube || dribbble) && (linkedin || behance)) && <div className="h-[22px] w-px bg-stroke-1 dark:bg-accent/10" />}

            {/* Linkedin */}
            {linkedin && (
              <a href={linkedin} className="group/social-link" aria-label={`${name}'s LinkedIn`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="11" viewBox="0 0 13 11" fill="none">
                  <path
                    d="M3.25 3.375C3.25 3.78921 3.58579 4.125 4 4.125C4.41421 4.125 4.75 3.78921 4.75 3.375V0.375C4.75 -0.0392136 4.41421 -0.375 4 -0.375C3.58579 -0.375 3.25 -0.0392136 3.25 0.375V3.375ZM3.25 10.375C3.25 10.7892 3.58579 11.125 4 11.125C4.41421 11.125 4.75 10.7892 4.75 10.375V4.375C4.75 3.96079 4.41421 3.625 4 3.625C3.58579 3.625 3.25 3.96079 3.25 4.375V10.375ZM1 3.375C1 3.78921 1.33579 4.125 1.75 4.125C2.16421 4.125 2.5 3.78921 2.5 3.375V1.375C2.5 0.960786 2.16421 0.625 1.75 0.625C1.33579 0.625 1 0.960786 1 1.375V3.375ZM1.75 10.375C2.16421 10.375 2.5 10.0392 2.5 9.625V5.375C2.5 4.96079 2.16421 4.625 1.75 4.625C1.33579 4.625 1 4.96079 1 5.375V9.625C1 10.0392 1.33579 10.375 1.75 10.375ZM7.75 4.375C7.75 3.96079 7.41421 3.625 7 3.625C6.58579 3.625 6.25 3.96079 6.25 4.375V10.375C6.25 10.7892 6.58579 11.125 7 11.125C7.41421 11.125 7.75 10.7892 7.75 10.375V6.875C7.75 6.32272 8.19772 5.875 8.75 5.875C9.30228 5.875 9.75 6.32272 9.75 6.875V10.375C9.75 10.7892 10.0858 11.125 10.5 11.125C10.9142 11.125 11.25 10.7892 11.25 10.375V6.875C11.25 5.49429 10.1307 4.375 8.75 4.375C8.30756 4.375 7.9009 4.49021 7.55178 4.69179C7.67566 4.59567 7.75 4.49339 7.75 4.375Z"
                    className="fill-secondary/40 dark:fill-accent/40 group-hover/social-link:fill-secondary dark:group-hover/social-link:fill-accent transition-colors duration-300 ease-team-ease-1"
                  />
                </svg>
              </a>
            )}

            {/* Behance */}
            {behance && (
              <a href={behance} className="group/social-link" aria-label={`${name}'s Behance`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="14" viewBox="0 0 16 14" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M1 7V1H4C5.65685 1 7 2.34315 7 4C7 5.65685 5.65685 7 4 7C5.65685 7 7 8.34315 7 10C7 11.6569 5.65685 13 4 13H1V7Z"
                    className="stroke-secondary/40 dark:stroke-accent/40 group-hover/social-link:stroke-secondary dark:group-hover/social-link:stroke-accent transition-colors duration-300 ease-team-ease-1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
