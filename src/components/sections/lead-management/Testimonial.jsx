import React from 'react';

function TestimonialCard({ content, image, alt, name, position, className, quoteClass, nameClass, positionClass }) {
  return (
    <div
      className={`flex h-[313px] flex-col items-start justify-between rounded-3xl px-6 py-12 lg:px-8 lg:py-14 ${className}`}
    >
      <p className={`font-inter-tight text-tagline-2 font-normal ${quoteClass}`}>
        {content}
      </p>

      <div className="flex items-center justify-center gap-x-3">
        <figure className="size-12 overflow-hidden rounded-full">
          <img
            src={image}
            alt={alt}
            className="size-full object-cover"
          />
        </figure>

        <div>
          <h3 className={`font-manrope text-manrope-heading-6 font-medium ${nameClass}`}>{name}</h3>
          <p className={`font-inter-tight text-tagline-3 font-normal ${positionClass}`}>{position}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonial() {
  const testimonials = [
    {
      content: "AI Optimizer has sped up our data analysis, allowing us to gain insights in minutes!",
      image: "./images/opai-avatar-img-275.png",
      alt: "Jordan Smith, Data Analyst",
      name: "Jordan Smith",
      position: "Data Analyst",
      className: "bg-white",
      quoteClass: "text-background-13/90",
      nameClass: "text-black",
      positionClass: "text-background-13/60",
      delay: "0.2",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3",
    },
    {
      content: "NeuralWorks has boosted our customer engagement significantly!",
      image: "./images/opai-avatar-img-276.png",
      alt: "Mia Thompson, Chief Operations Officer",
      name: "Mia Thompson",
      position: "Chief Operations Officer",
      className: "bg-white",
      quoteClass: "text-background-13/90",
      nameClass: "text-black",
      positionClass: "text-background-13/60",
      delay: "0.3",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3",
    },
    {
      content: "Integrating DeepThinker into our workflow has boosted efficiency tremendously!",
      image: "./images/opai-avatar-img-03.png",
      alt: "Alex Johnson, Customer Experience Lead",
      name: "Alex Johnson",
      position: "Customer Experience Lead",
      className: "bg-white",
      quoteClass: "text-background-13/90",
      nameClass: "text-black",
      positionClass: "text-background-13/60",
      delay: "0.4",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3",
    },
    {
      content: "Working with Nexsas has been a game-changer. Their solutions helped us save hours of manual work every week!",
      image: "./images/opai-avatar-img-274.png",
      alt: "Cleton, Founder, E-Commerce",
      name: "Cleton",
      position: "Founder, E-Commerce",
      className: "bg-background-1",
      quoteClass: "text-white/90",
      nameClass: "text-white",
      positionClass: "text-white/60",
      delay: "0.5",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3",
    },
    {
      content: "Working with Nexsas has been a game-changer. Their solutions helped us save hours of manual work every week!",
      image: "./images/opai-avatar-img-278.png",
      alt: "Cleton, Founder, GTH",
      name: "Cleton",
      position: "Founder, GTH",
      className: "bg-background-1",
      quoteClass: "text-white/90",
      nameClass: "text-white",
      positionClass: "text-white/60",
      delay: "0.6",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4",
    },
    {
      content: "Nexsas expertise in AI integration is unmatched. We've seen tremendous results since partnering with them.",
      image: "./images/opai-avatar-img-279.png",
      alt: "Prutalod, Healthcare Director",
      name: "Prutalod",
      position: "Healthcare Director",
      className: "bg-white",
      quoteClass: "text-background-13/90",
      nameClass: "text-black",
      positionClass: "text-background-13/60",
      delay: "0.7",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4",
    },
    {
      content: "Custom model, flawless support, and seamless API integration. Highly recommend.",
      image: "./images/opai-avatar-img-280.png",
      alt: "Elena T., CTO",
      name: "Elena T.",
      position: "CTO",
      className: "bg-white",
      quoteClass: "text-background-13/90",
      nameClass: "text-black",
      positionClass: "text-background-13/60",
      delay: "0.8",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4",
    },
    {
      content: "We have revolutionized the logistics industry by implementing cutting-edge technology that not only streamlines operations but also significantly reduces costs. Our innovative solutions have empowered businesses to enhance their supply chain efficiency and achieve remarkable savings. As Oliver, our Operations Director, proudly states.",
      image: "./images/opai-avatar-img-242.jpg",
      alt: "Ethan Green, Operations Manager",
      name: "Ethan Green",
      position: "Operations Manager",
      className: "bg-white",
      quoteClass: "text-background-13/90 line-clamp-3 xl:line-clamp-none",
      nameClass: "text-black",
      positionClass: "text-background-13/60",
      delay: "0.9",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-6",
    },
    {
      content: "Teaming up with Nexsas has totally changed the game for us. Their tools save us so much time on manual tasks every week! We've been able to focus more on strategic projects and innovation, which has really boosted our productivity. Plus, the support from their team has been fantastic, making the transition seamless!",
      image: "./images/opai-avatar-img-243.jpg",
      alt: "Cleton, Founder, E-Commerce",
      name: "Cleton",
      position: "Founder, E-Commerce",
      className: "bg-background-1",
      quoteClass: "text-white/90 line-clamp-3 xl:line-clamp-none",
      nameClass: "text-white",
      positionClass: "text-white/60",
      delay: "1.0",
      colClass: "col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-6",
    },
  ];

  return (
    <section className="py-[80px] md:py-[120px] xl:py-[156px]" aria-labelledby="testimonials-heading">
      <div className="main-container">
        <div className="space-y-19">
          <h2
            data-ns-animate
            className="text-sora-heading-3 lg:text-sora-heading-2 text-background-13/90 font-sora text-center font-normal"
          >
            What our clients say
          </h2>

          {/* testimonial cards */}
          <div className="grid grid-cols-12 items-center justify-center gap-4 xl:gap-2">
            {testimonials.map((test, index) => (
              <div
                key={index}
                data-ns-animate
                data-delay={test.delay}
                className={test.colClass}
              >
                <TestimonialCard
                  content={test.content}
                  image={test.image}
                  alt={test.alt}
                  name={test.name}
                  position={test.position}
                  className={test.className}
                  quoteClass={test.quoteClass}
                  nameClass={test.nameClass}
                  positionClass={test.positionClass}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
