import React from 'react';
import Icon from '../atoms/Icons';

export default function DropdownNavLink({ href, icon, title, description, className = '', ...props }) {
  return (
    <li>
      <a href={href} className={`group relative flex items-start gap-2 p-3 ${className}`} {...props}>
        {/* Hover background layer */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-background-3 dark:bg-background-7 opacity-0 group-hover:opacity-100 rounded-[10px] z-0 transition-all duration-400"
        />

        {/* Icon wrapper */}
        {icon && (
          <div
            className="border-stroke-1 relative z-10 mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg border p-1 dark:border-white/10"
          >
            <Icon name={icon} />
          </div>
        )}

        {/* Text descriptions */}
        <div className="relative z-10">
          <p className="text-tagline-1 text-secondary dark:text-accent font-normal">{title}</p>
          {description && (
            <p className="text-tagline-2 text-secondary/60 dark:text-accent/60 font-normal">
              {description}
            </p>
          )}
        </div>
      </a>
    </li>
  );
}
