import type { ReactNode, SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

const base: IconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

function Svg({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg {...base} {...props}>
      {children}
    </svg>
  );
}

export const SearchIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx='11' cy='11' r='7' />
    <path d='m20 20-3.5-3.5' />
  </Svg>
);
export const HeartIcon = ({ filled = false, ...props }: IconProps & { filled?: boolean }) => (
  <svg {...base} {...props} fill={filled ? 'currentColor' : 'none'}>
    <path d='M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z' />
  </svg>
);
export const CartIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx='9' cy='20' r='1.4' />
    <circle cx='18' cy='20' r='1.4' />
    <path d='M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 7H6' />
  </Svg>
);
export const CloseIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M18 6 6 18M6 6l12 12' />
  </Svg>
);
export const PlusIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M12 5v14M5 12h14' />
  </Svg>
);
export const MinusIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M5 12h14' />
  </Svg>
);
export const TrashIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M3 6h18' />
    <path d='M8 6V4h8v2' />
    <path d='M19 6l-1 14H6L5 6' />
  </Svg>
);
export const ArrowRight = (props: IconProps) => (
  <Svg {...props}>
    <path d='M5 12h14M13 6l6 6-6 6' />
  </Svg>
);
export const ArrowLeft = (props: IconProps) => (
  <Svg {...props}>
    <path d='M19 12H5M11 6l-6 6 6 6' />
  </Svg>
);
export const ArrowUp = (props: IconProps) => (
  <Svg {...props}>
    <path d='M12 19V5M6 11l6-6 6 6' />
  </Svg>
);
export const BookIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z' />
    <path d='M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5' />
  </Svg>
);
export const MaskIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M3 7c3-2 15-2 18 0 0 7-3 12-9 12S3 14 3 7z' />
    <path d='M7.5 11.5c1-.8 2.5-.8 3 0M13.5 11.5c.5-.8 2-.8 3 0' />
  </Svg>
);
export const BoltIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M13 2 4 14h7l-1 8 9-12h-7z' />
  </Svg>
);
export const MenuIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M4 7h16M4 12h16M4 17h16' />
  </Svg>
);
export const PlayIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='m7 4 13 8-13 8z' />
  </Svg>
);
export const PauseIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M8 5v14M16 5v14' />
  </Svg>
);
export const ExternalIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M14 4h6v6' />
    <path d='M20 4 10 14' />
    <path d='M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5' />
  </Svg>
);
export const SendIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M22 2 11 13M22 2l-7 20-4-9-9-4z' />
  </Svg>
);
export const CheckIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d='M20 6 9 17l-5-5' />
  </Svg>
);
