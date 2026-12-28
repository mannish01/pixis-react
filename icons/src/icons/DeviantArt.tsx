import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DeviantArt = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="20" y="0" width="6" height="1"/>
  <rect x="19" y="1" width="7" height="1"/>
  <rect x="19" y="2" width="7" height="1"/>
  <rect x="18" y="3" width="8" height="1"/>
  <rect x="17" y="4" width="9" height="1"/>
  <rect x="17" y="5" width="9" height="1"/>
  <rect x="6" y="6" width="20" height="1"/>
  <rect x="6" y="7" width="19" height="1"/>
  <rect x="6" y="8" width="18" height="1"/>
  <rect x="6" y="9" width="18" height="1"/>
  <rect x="6" y="10" width="17" height="1"/>
  <rect x="6" y="11" width="17" height="1"/>
  <rect x="6" y="12" width="16" height="1"/>
  <rect x="6" y="13" width="16" height="1"/>
  <rect x="11" y="14" width="10" height="1"/>
  <rect x="12" y="15" width="9" height="1"/>
  <rect x="11" y="16" width="9" height="1"/>
  <rect x="11" y="17" width="10" height="1"/>
  <rect x="10" y="18" width="16" height="1"/>
  <rect x="10" y="19" width="16" height="1"/>
  <rect x="9" y="20" width="17" height="1"/>
  <rect x="9" y="21" width="17" height="1"/>
  <rect x="8" y="22" width="18" height="1"/>
  <rect x="8" y="23" width="18" height="1"/>
  <rect x="7" y="24" width="19" height="1"/>
  <rect x="6" y="25" width="20" height="1"/>
  <rect x="6" y="26" width="9" height="1"/>
  <rect x="6" y="27" width="9" height="1"/>
  <rect x="6" y="28" width="8" height="1"/>
  <rect x="6" y="29" width="7" height="1"/>
  <rect x="6" y="30" width="7" height="1"/>
  <rect x="6" y="31" width="6" height="1"/>
  </svg>
);

DeviantArt.displayName = "DeviantArt";
