import React from 'react';
import { LinkPrimary } from './LeadManagementButtons';

function BlogCard({ image, date, badge1, badge2, title, alt }) {
  return (
    <article
      className="group underline-hover-effect-black w-full space-y-4 rounded-3xl bg-white p-4 lg:p-6 text-left"
    >
      <figure className="h-[276px] w-full overflow-hidden rounded-2xl">
        <a href="/blog-details.html">
          <img
            src={image}
            alt={alt}
            className="size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:rotate-1"
          />
        </a>
      </figure>

      <div className="space-y-4">
        <time
          className="font-inter-tight text-tagline-4 text-background-13/80 inline-block font-normal"
          dateTime="2025-07-05"
        >
          {date}
        </time>

        <div className="flex items-center justify-start gap-x-2">
          <div
            className="bg-background-13/5 text-background-13/50 font-inter-tight text-tagline-3 rounded-sm px-3 py-1 font-normal"
          >
            {badge1}
          </div>
          <div
            className="bg-background-13/5 text-background-13/50 font-inter-tight text-tagline-3 rounded-sm px-3 py-1 font-normal"
          >
            {badge2}
          </div>
        </div>

        <a
          href="/blog-details.html"
          className="font-sora blog-title-black text-sora-heading-5 text-background-13/90 line-clamp-2 block"
        >
          <h3 className="font-normal">{title}</h3>
        </a>
      </div>
    </article>
  );
}

export default function Blog() {
  const blogs = [
    {
      image: "./images/opai-img-313.png",
      date: "July 5, 2025",
      badge1: "Press",
      badge2: "Blog",
      title: "5 Ways AI is revolutionizing small businesses",
      delay: "0.2",
    },
    {
      image: "./images/opai-img-314.png",
      date: "July 6, 2025",
      badge1: "Press",
      badge2: "Blog",
      title: "Predictive analytics what it is and why you need It",
      delay: "0.3",
    },
    {
      image: "./images/opai-img-315.png",
      date: "July 7, 2025",
      badge1: "Press",
      badge2: "Blog",
      title: "How to Integrate AI Seamlessly Into Your Existing Systems",
      delay: "0.4",
    },
  ];

  return (
    <section className="py-[80px] md:py-[120px] xl:py-[156px]" aria-labelledby="blog-heading">
      <div className="main-container">
        <div className="space-y-13 md:space-y-[70px]">
          <h2
            data-ns-animate
            className="font-sora text-sora-heading-4 md:text-sora-heading-3 lg:text-sora-heading-2 text-background-13/90 text-center font-normal"
          >
            Stay informed, stay ahead
          </h2>

          {/* blogs grid */}
          <div className="grid grid-cols-12 items-center justify-center gap-4 lg:gap-x-2">
            {blogs.map((blog, index) => (
              <div key={index} data-ns-animate data-delay={blog.delay} className="col-span-12 md:col-span-6 lg:col-span-4">
                <BlogCard
                  image={blog.image}
                  date={blog.date}
                  badge1={blog.badge1}
                  badge2={blog.badge2}
                  title={blog.title}
                  alt={blog.title}
                />
              </div>
            ))}
          </div>
        </div>
        <div data-ns-animate data-delay="0.5" className="mt-[76px] text-center">
          <LinkPrimary
            buttonText="Read more articles"
            href="/blog.html"
          />
        </div>
      </div>
    </section>
  );
}
