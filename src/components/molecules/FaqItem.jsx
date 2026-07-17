import React from 'react';
import Icon from '../atoms/Icons';

export default function FaqItem({ question, answer, isOpenByDefault = false, ...props }) {
  return (
    <div
      className={`accordion-item ${isOpenByDefault ? 'active-accordion' : ''} bg-white rounded-2xl md:rounded-4xl px-6 md:px-8`}
      {...props}
    >
      <button
        className="accordion-action flex items-center cursor-pointer justify-between py-6 md:py-8 w-full"
      >
        <span
          className="flex-1 text-left lg:text-heading-6 text-tagline-1 font-normal text-secondary"
        >
          {question}
        </span>
        
        <span className="accordion-arrow ml-2.5 block sm:ml-auto">
          <Icon
            name="chevronDown"
            width="16"
            height="16"
            stroke="currentColor"
            strokeOpacity="0.8"
            strokeWidth="1.5"
            className="stroke-secondary dark:stroke-accent"
          />
        </span>
      </button>
      
      <div className="accordion-content">
        <div className="border-t border-t-stroke-2 pt-6 pb-8">
          <p className="text-secondary/60 dark:text-accent/60 font-normal">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
