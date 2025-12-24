import React from 'react';

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 50"
    width="120"
    height="30"
    {...props}
  >
    <defs>
      <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      fill="url(#logo-gradient)"
      d="M10 40 C15 10, 35 10, 40 40"
      stroke="url(#logo-gradient)"
      strokeWidth="4"
      strokeLinecap="round"
    >
      <animate attributeName="d" values="M10 40 C15 10, 35 10, 40 40;M10 40 C25 25, 25 25, 40 40;M10 40 C15 10, 35 10, 40 40" dur="4s" repeatCount="indefinite" />
    </path>
    <circle cx="25" cy="15" r="7" fill="hsl(var(--accent))">
       <animate attributeName="cy" values="15;10;15" dur="2s" repeatCount="indefinite" />
    </circle>
    
    <text
      x="55"
      y="35"
      fontFamily="PT Sans, sans-serif"
      fontSize="30"
      fontWeight="bold"
      fill="hsl(var(--foreground))"
    >
      LightUp
    </text>
  </svg>
);

export default Logo;
