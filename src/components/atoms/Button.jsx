import React from 'react';

export default function Button({
  href,
  children,
  variant = 'primary', // 'primary', 'secondary', 'outline', 'text', 'banner-accent', 'banner-outline'
  className = '',
  ...props
}) {
  // Map variant to styling classes to keep styles DRY
  const baseClasses = "cursor-pointer text-center transition-all duration-300 ease-in-out font-normal text-nowrap hover:scale-102";
  
  let variantClasses = "";
  if (variant === 'primary') {
    variantClasses = "shadow-1 text-tagline-1 bg-secondary hover:bg-primary-500 border-secondary hover:border-primary-500 flex h-11 items-center justify-center rounded-full border px-5 py-3 font-medium text-white";
  } else if (variant === 'outline') {
    variantClasses = "shadow-1 bg-transparent border-stroke-7 h-8 flex items-center justify-center text-secondary border px-4 py-1 rounded-full";
  } else if (variant === 'text') {
    variantClasses = "hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent rounded-full border border-transparent px-5 py-3";
  } else if (variant === 'banner-accent') {
    variantClasses = "shadow-1 bg-background-5 hidden h-8 md:inline-block border-stroke-7 text-accent px-4 py-1 rounded-full";
  } else if (variant === 'banner-outline') {
    variantClasses = "shadow-1 bg-transparent border-stroke-7 h-8 flex items-center justify-center text-secondary border px-4 py-1 rounded-full";
  }

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      <span>{children}</span>
    </button>
  );
}
