import React from 'react';

export default function Clients() {
  const logos = [
    { src: "./images/icons/scapic-metal-without-text.svg", alt: "Scapic logo" },
    { src: "./images/icons/notion-metal-without-text.svg", alt: "Notion logo" },
    { src: "./images/icons/hotjar-metal-without-text.svg", alt: "Hotjar logo" },
    { src: "./images/icons/discord-metal-without-text.svg", alt: "Discord logo" },
    { src: "./images/icons/dropbox-metal-without-text.svg", alt: "Dropbox logo" },
    { src: "./images/icons/stripe-metal-without-text.svg", alt: "Stripe logo" },
    { src: "./images/icons/spotify-metal-without-text.svg", alt: "Spotify logo" },
    { src: "./images/icons/asana-metal-without-text.svg", alt: "Asana logo" },
    { src: "./images/icons/secure-space-metal-without-text.svg", alt: "Secure Space logo" },
  ];

  return (
    <section
      className="pt-[45px] md:pt-[85px]"
      aria-label="Our clients and partners"
    >
      <div className="main-container">
        <div
          data-ns-animate
          data-delay="0.1"
          className="flex size-full items-center justify-evenly max-sm:gap-x-3"
          role="list"
          aria-label="Client logos"
        >
          {logos.map((logo, index) => (
            <figure key={index} className="h-11 w-7" role="listitem">
              <img
                src={logo.src}
                alt={logo.alt}
                className="size-full"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
