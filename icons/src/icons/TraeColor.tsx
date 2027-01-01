import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const TraeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
    <rect x="0" y="4" width="32" height="1" fill="#32F08C"/>
  <rect x="0" y="5" width="32" height="1" fill="#32F08C"/>
  <rect x="0" y="6" width="32" height="1" fill="#32F08C"/>
  <rect x="0" y="7" width="32" height="1" fill="#32F08C"/>
  <rect x="0" y="8" width="32" height="1" fill="#32F08C"/>
  <rect x="0" y="9" width="32" height="1" fill="#32F08C"/>
  <rect x="0" y="10" width="5" height="1" fill="#32F08C"/>
  <rect x="27" y="10" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="11" width="5" height="1" fill="#32F08C"/>
  <rect x="27" y="11" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="12" width="5" height="1" fill="#32F08C"/>
  <rect x="12" y="12" width="1" height="1" fill="#32F08C"/>
  <rect x="13" y="12" width="1" height="1" fill="#31F08C"/>
  <rect x="21" y="12" width="2" height="1" fill="#32F08C"/>
  <rect x="27" y="12" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="13" width="5" height="1" fill="#32F08C"/>
  <rect x="11" y="13" width="3" height="1" fill="#32F08C"/>
  <rect x="14" y="13" width="1" height="1" fill="#32F08B"/>
  <rect x="20" y="13" width="4" height="1" fill="#32F08C"/>
  <rect x="27" y="13" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="14" width="5" height="1" fill="#32F08C"/>
  <rect x="10" y="14" width="6" height="1" fill="#32F08C"/>
  <rect x="19" y="14" width="6" height="1" fill="#32F08C"/>
  <rect x="27" y="14" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="15" width="5" height="1" fill="#32F08C"/>
  <rect x="9" y="15" width="7" height="1" fill="#32F08C"/>
  <rect x="18" y="15" width="8" height="1" fill="#32F08C"/>
  <rect x="27" y="15" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="16" width="5" height="1" fill="#32F08C"/>
  <rect x="9" y="16" width="7" height="1" fill="#32F08C"/>
  <rect x="18" y="16" width="8" height="1" fill="#32F08C"/>
  <rect x="27" y="16" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="17" width="5" height="1" fill="#32F08C"/>
  <rect x="10" y="17" width="5" height="1" fill="#32F08C"/>
  <rect x="19" y="17" width="6" height="1" fill="#32F08C"/>
  <rect x="27" y="17" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="18" width="5" height="1" fill="#32F08C"/>
  <rect x="11" y="18" width="3" height="1" fill="#32F08C"/>
  <rect x="20" y="18" width="4" height="1" fill="#32F08C"/>
  <rect x="27" y="18" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="19" width="5" height="1" fill="#32F08C"/>
  <rect x="12" y="19" width="1" height="1" fill="#32F08C"/>
  <rect x="21" y="19" width="2" height="1" fill="#32F08C"/>
  <rect x="27" y="19" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="20" width="5" height="1" fill="#32F08C"/>
  <rect x="27" y="20" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="21" width="5" height="1" fill="#32F08C"/>
  <rect x="27" y="21" width="5" height="1" fill="#32F08C"/>
  <rect x="0" y="22" width="32" height="1" fill="#32F08C"/>
  <rect x="4" y="23" width="28" height="1" fill="#32F08C"/>
  <rect x="4" y="24" width="28" height="1" fill="#32F08C"/>
  <rect x="4" y="25" width="28" height="1" fill="#32F08C"/>
  <rect x="4" y="26" width="28" height="1" fill="#32F08C"/>
  <rect x="4" y="27" width="28" height="1" fill="#32F08C"/>
  </svg>
);

TraeColor.displayName = "TraeColor";
