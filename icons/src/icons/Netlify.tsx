import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Netlify = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="2" height="1"/>
  <rect x="14" y="1" width="4" height="1"/>
  <rect x="13" y="2" width="6" height="1"/>
  <rect x="12" y="3" width="8" height="1"/>
  <rect x="11" y="4" width="10" height="1"/>
  <rect x="11" y="5" width="9" height="1"/>
  <rect x="11" y="6" width="8" height="1"/>
  <rect x="11" y="7" width="7" height="1"/>
  <rect x="11" y="8" width="6" height="1"/>
  <rect x="11" y="9" width="5" height="1"/>
  <rect x="11" y="10" width="4" height="1"/>
  <rect x="4" y="11" width="1" height="1"/>
  <rect x="11" y="11" width="3" height="1"/>
  <rect x="26" y="11" width="2" height="1"/>
  <rect x="3" y="12" width="3" height="1"/>
  <rect x="11" y="12" width="2" height="1"/>
  <rect x="23" y="12" width="6" height="1"/>
  <rect x="2" y="13" width="5" height="1"/>
  <rect x="11" y="13" width="1" height="1"/>
  <rect x="20" y="13" width="10" height="1"/>
  <rect x="1" y="14" width="7" height="1"/>
  <rect x="16" y="14" width="15" height="1"/>
  <rect x="0" y="15" width="9" height="1"/>
  <rect x="13" y="15" width="19" height="1"/>
  <rect x="0" y="16" width="9" height="1"/>
  <rect x="13" y="16" width="19" height="1"/>
  <rect x="1" y="17" width="7" height="1"/>
  <rect x="16" y="17" width="15" height="1"/>
  <rect x="2" y="18" width="5" height="1"/>
  <rect x="11" y="18" width="1" height="1"/>
  <rect x="20" y="18" width="10" height="1"/>
  <rect x="3" y="19" width="3" height="1"/>
  <rect x="11" y="19" width="2" height="1"/>
  <rect x="23" y="19" width="6" height="1"/>
  <rect x="4" y="20" width="1" height="1"/>
  <rect x="11" y="20" width="3" height="1"/>
  <rect x="26" y="20" width="2" height="1"/>
  <rect x="11" y="21" width="4" height="1"/>
  <rect x="11" y="22" width="5" height="1"/>
  <rect x="11" y="23" width="6" height="1"/>
  <rect x="11" y="24" width="7" height="1"/>
  <rect x="11" y="25" width="8" height="1"/>
  <rect x="11" y="26" width="9" height="1"/>
  <rect x="11" y="27" width="10" height="1"/>
  <rect x="12" y="28" width="8" height="1"/>
  <rect x="13" y="29" width="6" height="1"/>
  <rect x="14" y="30" width="4" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

Netlify.displayName = "Netlify";
