import React from 'react';
import { LinkPrimary } from './LeadManagementButtons';

function ServicesCard({ title, description, icon }) {
  return (
    <div
      className="flex h-[300px] flex-col items-start justify-between rounded-3xl bg-white p-8 lg:h-[370px] xl:p-14"
      aria-label={title}
    >
      <span
        className="bg-background-3 flex size-17 items-center justify-center rounded-3xl p-4"
        aria-hidden="true"
      >
        <span className={`${icon} text-4xl text-white`}></span>
      </span>

      <div className="space-y-1">
        <h3
          className="font-sora text-sora-heading-5 xl:text-sora-heading-4 text-background-13/80 tracking-[-1.28px]"
          itemprop="name"
        >
          {title}
        </h3>
        <p
          className="font-inter-tight text-background-13/50 text-tagline-2 max-w-[250px] font-normal"
          itemprop="description"
        >
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Solutions() {
  const cards = [
    {
      title: "Deep Learning",
      description: "Train multi-layer Neural Networks for complex pattern recognition and prediction.",
      icon: "ns-shape-1",
      delay: "0.1",
      className: "col-span-12 md:col-span-6 lg:col-span-4",
    },
    {
      title: "Computer Vision",
      description: "Image and video analysis powered by convolutions Neural Networks (CNNs).",
      icon: "ns-shape-2",
      delay: "0.2",
      className: "col-span-12 md:col-span-6 lg:col-span-4",
    },
    {
      title: "NLP & Transformers",
      description: "Language understanding and generation with transformer architectures.",
      icon: "ns-shape-3",
      delay: "0.3",
      className: "col-span-12 md:col-span-6 lg:col-span-4",
    },
    {
      title: "Neural Architecture",
      description: "Custom network design, hyperparameter tuning, and automated ML (NAS).",
      icon: "ns-shape-4",
      delay: "0.4",
      className: "col-span-12 md:col-span-6",
    },
    {
      title: "Model Deployment",
      description: "Production inference APIs and edge deployment for trained Neural Networks.",
      icon: "ns-shape-5",
      delay: "0.5",
      className: "col-span-12 col-start-auto md:col-span-6 md:col-start-4 lg:col-start-auto",
    },
  ];

  return (
    <section className="py-[80px] md:py-[120px] xl:py-[156px]" aria-labelledby="solutions-heading">
      <div className="main-container">
        <div className="space-y-14">
          {/* content */}
          <div className="space-y-3">
            <h2
              data-ns-animate
              className="font-sora text-sora-heading-4 md:text-sora-heading-3 lg:text-sora-heading-2 text-background-13/90 mx-auto max-w-[703px] text-center font-normal"
            >
              Smart solutions, tailored for you
            </h2>
            <p
              data-ns-animate
              data-delay="0.2"
              className="font-inter-tight text-tagline-1 text-background-13/60 mx-auto max-w-[390px] text-center font-normal"
              itemprop="description"
            >
              Empowering industries with AI-driven innovation to solve real-world challenges.
            </p>
          </div>

          {/* cards */}
          <div
            className="grid grid-cols-12 items-center justify-center gap-4 *:col-span-12 md:*:col-span-6 lg:gap-2 lg:*:col-start-auto md:[&>*:last-child]:col-span-12 lg:[&>*:nth-child(5n+1)]:col-span-4 lg:[&>*:nth-child(5n+2)]:col-span-4 lg:[&>*:nth-child(5n+3)]:col-span-4 lg:[&>*:nth-child(5n+4)]:col-span-6 lg:[&>*:nth-child(5n+5)]:col-span-6"
            role="list"
            aria-label="AI solutions"
          >
            {cards.map((card, index) => (
              <div key={index} data-ns-animate data-delay={card.delay} className={card.className}>
                <a href="/service-details.html" className="block h-full">
                  <ServicesCard title={card.title} description={card.description} icon={card.icon} />
                </a>
              </div>
            ))}
          </div>

          {/* btn */}
          <div
            data-ns-animate
            data-delay="0.8"
            className="text-center"
            role="region"
            aria-label="Call to action"
          >
            <LinkPrimary buttonText="Discover our services" href="/services.html" />
          </div>
        </div>
      </div>
    </section>
  );
}
