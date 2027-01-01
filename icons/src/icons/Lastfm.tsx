import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Lastfm = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="1" height="1"/>
  <rect x="22" y="12" width="2" height="1"/>
  <rect x="0" y="13" width="1" height="1"/>
  <rect x="14" y="13" width="1" height="1"/>
  <rect x="21" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="4" y="14" width="2" height="1"/>
  <rect x="10" y="14" width="2" height="1"/>
  <rect x="14" y="14" width="3" height="1"/>
  <rect x="21" y="14" width="2" height="1"/>
  <rect x="26" y="14" width="2" height="1"/>
  <rect x="30" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="3" y="15" width="2" height="1"/>
  <rect x="6" y="15" width="2" height="1"/>
  <rect x="9" y="15" width="1" height="1"/>
  <rect x="11" y="15" width="2" height="1"/>
  <rect x="14" y="15" width="2" height="1"/>
  <rect x="21" y="15" width="2" height="1"/>
  <rect x="24" y="15" width="2" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="3" y="16" width="1" height="1"/>
  <rect x="7" y="16" width="1" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="1" height="1"/>
  <rect x="21" y="16" width="1" height="1"/>
  <rect x="24" y="16" width="2" height="1"/>
  <rect x="28" y="16" width="1" height="1"/>
  <rect x="31" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="1" height="1"/>
  <rect x="3" y="17" width="1" height="1"/>
  <rect x="7" y="17" width="1" height="1"/>
  <rect x="10" y="17" width="3" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="21" y="17" width="1" height="1"/>
  <rect x="24" y="17" width="2" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="31" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="1" height="1"/>
  <rect x="3" y="18" width="1" height="1"/>
  <rect x="8" y="18" width="1" height="1"/>
  <rect x="12" y="18" width="1" height="1"/>
  <rect x="14" y="18" width="1" height="1"/>
  <rect x="18" y="18" width="1" height="1"/>
  <rect x="21" y="18" width="1" height="1"/>
  <rect x="24" y="18" width="2" height="1"/>
  <rect x="28" y="18" width="1" height="1"/>
  <rect x="31" y="18" width="1" height="1"/>
  <rect x="0" y="19" width="2" height="1"/>
  <rect x="4" y="19" width="3" height="1"/>
  <rect x="8" y="19" width="4" height="1"/>
  <rect x="15" y="19" width="2" height="1"/>
  <rect x="18" y="19" width="2" height="1"/>
  <rect x="21" y="19" width="1" height="1"/>
  <rect x="24" y="19" width="2" height="1"/>
  <rect x="28" y="19" width="1" height="1"/>
  <rect x="31" y="19" width="1" height="1"/>
  </svg>
);

Lastfm.displayName = "Lastfm";
