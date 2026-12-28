import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Solana = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="2" width="27" height="1"/>
  <rect x="4" y="3" width="27" height="1"/>
  <rect x="3" y="4" width="27" height="1"/>
  <rect x="3" y="5" width="27" height="1"/>
  <rect x="2" y="6" width="27" height="1"/>
  <rect x="1" y="7" width="27" height="1"/>
  <rect x="0" y="8" width="27" height="1"/>
  <rect x="0" y="13" width="27" height="1"/>
  <rect x="1" y="14" width="27" height="1"/>
  <rect x="2" y="15" width="27" height="1"/>
  <rect x="3" y="16" width="27" height="1"/>
  <rect x="4" y="17" width="27" height="1"/>
  <rect x="5" y="18" width="27" height="1"/>
  <rect x="5" y="23" width="27" height="1"/>
  <rect x="4" y="24" width="27" height="1"/>
  <rect x="3" y="25" width="27" height="1"/>
  <rect x="3" y="26" width="26" height="1"/>
  <rect x="2" y="27" width="27" height="1"/>
  <rect x="1" y="28" width="27" height="1"/>
  <rect x="0" y="29" width="27" height="1"/>
  </svg>
);

Solana.displayName = "Solana";
