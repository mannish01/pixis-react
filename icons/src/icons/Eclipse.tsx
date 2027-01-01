import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Eclipse = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="2" height="1"/>
  <rect x="9" y="1" width="2" height="1"/>
  <rect x="13" y="1" width="9" height="1"/>
  <rect x="7" y="2" width="2" height="1"/>
  <rect x="11" y="2" width="13" height="1"/>
  <rect x="6" y="3" width="2" height="1"/>
  <rect x="9" y="3" width="17" height="1"/>
  <rect x="5" y="4" width="2" height="1"/>
  <rect x="8" y="4" width="19" height="1"/>
  <rect x="4" y="5" width="2" height="1"/>
  <rect x="7" y="5" width="21" height="1"/>
  <rect x="3" y="6" width="2" height="1"/>
  <rect x="6" y="6" width="23" height="1"/>
  <rect x="2" y="7" width="3" height="1"/>
  <rect x="6" y="7" width="24" height="1"/>
  <rect x="2" y="8" width="2" height="1"/>
  <rect x="5" y="8" width="25" height="1"/>
  <rect x="1" y="9" width="3" height="1"/>
  <rect x="5" y="9" width="26" height="1"/>
  <rect x="1" y="10" width="2" height="1"/>
  <rect x="4" y="10" width="27" height="1"/>
  <rect x="1" y="11" width="2" height="1"/>
  <rect x="5" y="11" width="26" height="1"/>
  <rect x="0" y="12" width="3" height="1"/>
  <rect x="0" y="13" width="3" height="1"/>
  <rect x="4" y="13" width="28" height="1"/>
  <rect x="0" y="14" width="32" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="0" y="17" width="32" height="1"/>
  <rect x="0" y="18" width="3" height="1"/>
  <rect x="4" y="18" width="28" height="1"/>
  <rect x="0" y="19" width="3" height="1"/>
  <rect x="1" y="20" width="2" height="1"/>
  <rect x="4" y="20" width="27" height="1"/>
  <rect x="1" y="21" width="2" height="1"/>
  <rect x="4" y="21" width="27" height="1"/>
  <rect x="1" y="22" width="3" height="1"/>
  <rect x="5" y="22" width="26" height="1"/>
  <rect x="2" y="23" width="2" height="1"/>
  <rect x="5" y="23" width="25" height="1"/>
  <rect x="2" y="24" width="3" height="1"/>
  <rect x="6" y="24" width="24" height="1"/>
  <rect x="3" y="25" width="2" height="1"/>
  <rect x="6" y="25" width="23" height="1"/>
  <rect x="4" y="26" width="2" height="1"/>
  <rect x="7" y="26" width="21" height="1"/>
  <rect x="5" y="27" width="2" height="1"/>
  <rect x="8" y="27" width="19" height="1"/>
  <rect x="6" y="28" width="2" height="1"/>
  <rect x="9" y="28" width="17" height="1"/>
  <rect x="7" y="29" width="2" height="1"/>
  <rect x="11" y="29" width="13" height="1"/>
  <rect x="9" y="30" width="2" height="1"/>
  <rect x="13" y="30" width="9" height="1"/>
  <rect x="11" y="31" width="2" height="1"/>
  </svg>
);

Eclipse.displayName = "Eclipse";
