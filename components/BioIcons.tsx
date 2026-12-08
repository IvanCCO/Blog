import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = { "aria-hidden": true, focusable: false, height: 15, width: 21 };

export function BrazilFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props} viewBox="0 0 21 15">
      <rect width="21" height="15" rx="2.5" fill="#229e45" />
      <path d="M10.5 2 18.5 7.5 10.5 13 2.5 7.5Z" fill="#f8e509" />
      <circle cx="10.5" cy="7.5" r="3.3" fill="#2b3fb6" />
      <path d="M7.4 6.9c2-.5 4.6-.2 6.3 1.2" stroke="#fff" strokeWidth=".6" fill="none" />
    </svg>
  );
}

export function SaoPauloFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props} viewBox="0 0 21 15">
      <clipPath id="sp-clip"><rect width="21" height="15" rx="2.5" /></clipPath>
      <g clipPath="url(#sp-clip)">
        <rect width="21" height="15" fill="#f4f1f6" />
        {[1, 3, 5, 7, 9, 11].map(i => <rect key={i} y={(i * 15) / 13} width="21" height={15 / 13} fill="#1b1b1f" />)}
        <rect y={(12 * 15) / 13} width="21" height={15 / 13} fill="#1b1b1f" />
        <rect width="9.5" height="8" fill="#d6212e" />
        <circle cx="4.75" cy="4" r="2.8" fill="#fff" />
        <path d="M3.4 3.3 5 2.9 6.3 4 5.9 5.3 4.6 5.6 3.5 4.9Z" fill="#d6212e" />
      </g>
    </svg>
  );
}

export function BeerMug(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} width={17} height={17} {...props} viewBox="0 0 17 17">
      <path d="M12 6h1.6a2 2 0 0 1 2 2v2.4a2 2 0 0 1-2 2H12" fill="none" stroke="#e9b977" strokeWidth="1.3" />
      <rect x="2.6" y="5" width="9.4" height="10" rx="1.6" fill="#e9b977" />
      <rect x="4.6" y="7" width="1.2" height="6" rx=".6" fill="#fff" opacity=".35" />
      <rect x="7.4" y="7" width="1.2" height="6" rx=".6" fill="#fff" opacity=".35" />
      <path d="M2.4 5.2c-.9-.2-1.3-1.8.1-2.5.2-1.2 1.9-1.6 2.6-.7C6 1 7.6 1.3 8 2.2c1.2-.5 2.6.3 2.5 1.5 1.3.2 1.6 1.7.5 2.4Z" fill="#fff" />
    </svg>
  );
}
