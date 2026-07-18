import React from 'react';
import { LinkPrimary } from './LeadManagementButtons';

function EcosystemCard({ icon, alt, title, description, delay }) {
  return (
    <div
      data-ns-animate
      data-delay={delay}
      className="col-span-12 space-y-2 rounded-3xl bg-white p-5 md:col-span-6 lg:col-span-4 lg:p-6 xl:p-8"
    >
      <div
        className="flex flex-col items-center justify-center gap-x-3 gap-y-3 md:flex-row md:justify-start md:gap-y-0"
      >
        <span className="bg-background-8 flex size-[72px] items-center justify-center rounded-3xl p-2">
          <figure
            className="flex size-14 items-center justify-center overflow-hidden rounded-[20px] bg-white"
          >
            <img src={icon} alt={alt} className="size-[34px]" />
          </figure>
        </span>
        <h3 className="font-inter-tight text-tagline-1 font-medium text-black">{title}</h3>
      </div>

      <p
        className="text-background-13/60 text-tagline-2 mx-auto max-w-[200px] text-center font-normal md:mx-0 md:text-left"
      >
        {description}
      </p>
    </div>
  );
}

export default function Ecosystem() {
  const cards = [
    { icon: "./images/icons/slack.svg", title: "Slack", delay: "0.3" },
    { icon: "./images/icons/discord.svg", title: "Discord", delay: "0.4" },
    { icon: "./images/icons/telegram.svg", title: "Telegram", delay: "0.5" },
    { icon: "./images/icons/messenger-dark.svg", title: "Messenger", delay: "0.6" },
    { icon: "./images/icons/duolingo.svg", title: "Duolingo", delay: "0.7" },
    { icon: "./images/icons/skype.svg", title: "Skype", delay: "0.8" },
  ];

  return (
    <section
      className="py-[80px] md:py-[120px] xl:py-[156px]"
      aria-labelledby="ecosystem-heading"
    >
      <div className="main-container">
        <div className="space-y-14">
          {/* text */}
          <div className="space-y-3 text-center">
            <h2
              data-ns-animate
              className="text-sora-heading-3 lg:text-sora-heading-2 text-background-13/90 font-sora font-normal"
            >
              Nexsas works with your ecosystem
            </h2>
            <p
              data-ns-animate
              data-delay="0.2"
              className="font-inter-tight text-tagline-2 text-background-13/50 font-normal"
            >
              Nexsas works with your ecosystem
            </p>
          </div>

          {/* cards */}
          <div
            className="grid grid-cols-12 items-center justify-center gap-4 md:gap-2"
            role="list"
            aria-label="Platform integrations"
          >
            {cards.map((card, index) => (
              <EcosystemCard
                key={index}
                icon={card.icon}
                alt="Nexsas"
                title={card.title}
                description="Send voice-generated alerts directly to team chats."
                delay={card.delay}
              />
            ))}
          </div>
        </div>

        <div data-ns-animate data-delay="0.9" className="mt-19 text-center">
          <LinkPrimary
            buttonText="See all integrations"
            href="/integration.html"
          />
        </div>
      </div>
    </section>
  );
}
