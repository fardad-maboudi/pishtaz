import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const SearchIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const MenuIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const ChevronDownIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ArrowLeftIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M19 12H5m0 0 6-6m-6 6 6 6" />
  </svg>
);

export const PhoneIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6L16.5 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z" />
  </svg>
);

export const MailIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const PinIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const ClockIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const CheckIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const SparkIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 3l1.8 4.9L18.7 9.7l-4.9 1.8L12 16.4l-1.8-4.9L5.3 9.7l4.9-1.8z" />
    <path d="M18.5 15.5l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" />
  </svg>
);

export const WrenchIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M15.5 3a5.5 5.5 0 0 0-5 7.6L3.4 17.7a2 2 0 0 0 2.8 2.8l7.1-7.1A5.5 5.5 0 0 0 21 8.4l-3 1.7-2.2-2.2 1.7-3z" />
  </svg>
);

export const ShieldIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 3l7 2.5v5.7c0 4.5-3 7.6-7 9.8-4-2.2-7-5.3-7-9.8V5.5z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const TruckIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3 7h9v9H3zM12 10h4l3 3v3h-7z" />
    <circle cx="6.5" cy="18" r="1.8" />
    <circle cx="16.5" cy="18" r="1.8" />
  </svg>
);

export const GearIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3.5v2M12 18.5v2M4.2 7.8l1.7 1M18.1 15.2l1.7 1M4.2 16.2l1.7-1M18.1 8.8l1.7-1" />
  </svg>
);

export const GraduationIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3 9l9-4 9 4-9 4z" />
    <path d="M7 11v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4" />
  </svg>
);

export const SupportIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4.5 13a7.5 7.5 0 0 1 15 0" />
    <rect x="2.5" y="13" width="4" height="6" rx="2" />
    <rect x="17.5" y="13" width="4" height="6" rx="2" />
    <path d="M19.5 19v.5a2.5 2.5 0 0 1-2.5 2.5h-3" />
  </svg>
);

export const ChartIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4 20V6M9 20V10M14 20V4M19 20v-8" />
  </svg>
);

export const WhatsappIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-3.9A8 8 0 1 1 20 11.5z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.7 0 1.2-.6 1-1.2l-.2-.6-1.7-.6-.8.9a4.4 4.4 0 0 1-2-2l.9-.8-.6-1.7-.6-.2c-.6-.2-1.2.3-1.2 1z" />
  </svg>
);

export const TelegramIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M21 4.5 3.5 11l4.5 1.8L10 19l2.8-3.6 4 2.6z" />
    <path d="m8 12.8 8.6-5.3-7.2 7" />
  </svg>
);

export const InstagramIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.8" fill="currentColor" />
  </svg>
);

export const CopyIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M15 5.5A2.5 2.5 0 0 0 12.5 4H6.5A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 5.5 15" />
  </svg>
);
