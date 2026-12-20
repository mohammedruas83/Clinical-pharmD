import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Deep navy rounded architectural tile */}
    <rect width="40" height="40" rx="10" className="fill-navy-900 dark:fill-teal-600" />
    {/* Medical cross outline */}
    <path
      d="M17 9H23V17H31V23H23V31H17V23H9V17H17V9Z"
      className="fill-white/15 dark:fill-navy-950/20"
    />
    {/* Diagonal capsule silhouette integrating the cross */}
    <g transform="rotate(-45 20 20)">
      <rect x="13" y="10" width="14" height="20" rx="7" className="fill-teal-400 dark:fill-white" />
      <path d="M13 20H27V23C27 26.866 23.866 30 20 30C16.134 30 13 26.866 13 23V20Z" className="fill-white dark:fill-navy-900" />
    </g>
    {/* Subtle Rx accent slash dot */}
    <rect x="18.25" y="15.5" width="3.5" height="9" rx="1.75" className="fill-navy-900 dark:fill-teal-600" />
    <rect x="15.5" y="18.25" width="9" height="3.5" rx="1.75" className="fill-navy-900 dark:fill-teal-600" />
  </svg>
);
