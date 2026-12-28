import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SoundCloud = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="9" width="6" height="1"/>
  <rect x="16" y="10" width="8" height="1"/>
  <rect x="16" y="11" width="9" height="1"/>
  <rect x="9" y="12" width="1" height="1"/>
  <rect x="13" y="12" width="1" height="1"/>
  <rect x="16" y="12" width="10" height="1"/>
  <rect x="7" y="13" width="1" height="1"/>
  <rect x="9" y="13" width="1" height="1"/>
  <rect x="11" y="13" width="1" height="1"/>
  <rect x="13" y="13" width="1" height="1"/>
  <rect x="16" y="13" width="10" height="1"/>
  <rect x="7" y="14" width="1" height="1"/>
  <rect x="9" y="14" width="1" height="1"/>
  <rect x="11" y="14" width="1" height="1"/>
  <rect x="13" y="14" width="2" height="1"/>
  <rect x="16" y="14" width="12" height="1"/>
  <rect x="2" y="15" width="1" height="1"/>
  <rect x="7" y="15" width="1" height="1"/>
  <rect x="9" y="15" width="1" height="1"/>
  <rect x="11" y="15" width="1" height="1"/>
  <rect x="13" y="15" width="2" height="1"/>
  <rect x="16" y="15" width="15" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="2" y="16" width="1" height="1"/>
  <rect x="5" y="16" width="1" height="1"/>
  <rect x="7" y="16" width="1" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="11" y="16" width="1" height="1"/>
  <rect x="13" y="16" width="2" height="1"/>
  <rect x="16" y="16" width="15" height="1"/>
  <rect x="0" y="17" width="1" height="1"/>
  <rect x="2" y="17" width="4" height="1"/>
  <rect x="7" y="17" width="1" height="1"/>
  <rect x="9" y="17" width="1" height="1"/>
  <rect x="11" y="17" width="1" height="1"/>
  <rect x="13" y="17" width="2" height="1"/>
  <rect x="16" y="17" width="16" height="1"/>
  <rect x="0" y="18" width="1" height="1"/>
  <rect x="2" y="18" width="4" height="1"/>
  <rect x="7" y="18" width="1" height="1"/>
  <rect x="9" y="18" width="1" height="1"/>
  <rect x="11" y="18" width="1" height="1"/>
  <rect x="13" y="18" width="2" height="1"/>
  <rect x="16" y="18" width="16" height="1"/>
  <rect x="0" y="19" width="1" height="1"/>
  <rect x="2" y="19" width="4" height="1"/>
  <rect x="7" y="19" width="1" height="1"/>
  <rect x="9" y="19" width="1" height="1"/>
  <rect x="11" y="19" width="1" height="1"/>
  <rect x="13" y="19" width="2" height="1"/>
  <rect x="16" y="19" width="16" height="1"/>
  <rect x="0" y="20" width="1" height="1"/>
  <rect x="2" y="20" width="1" height="1"/>
  <rect x="5" y="20" width="1" height="1"/>
  <rect x="7" y="20" width="1" height="1"/>
  <rect x="9" y="20" width="1" height="1"/>
  <rect x="11" y="20" width="1" height="1"/>
  <rect x="13" y="20" width="2" height="1"/>
  <rect x="16" y="20" width="16" height="1"/>
  <rect x="2" y="21" width="1" height="1"/>
  <rect x="5" y="21" width="1" height="1"/>
  <rect x="7" y="21" width="1" height="1"/>
  <rect x="9" y="21" width="1" height="1"/>
  <rect x="11" y="21" width="1" height="1"/>
  <rect x="13" y="21" width="1" height="1"/>
  <rect x="16" y="21" width="15" height="1"/>
  <rect x="7" y="22" width="1" height="1"/>
  <rect x="9" y="22" width="1" height="1"/>
  <rect x="11" y="22" width="1" height="1"/>
  <rect x="16" y="22" width="14" height="1"/>
  </svg>
);

SoundCloud.displayName = "SoundCloud";
