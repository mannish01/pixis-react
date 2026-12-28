import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Opera = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1"/>
  <rect x="9" y="1" width="14" height="1"/>
  <rect x="7" y="2" width="10" height="1"/>
  <rect x="23" y="2" width="1" height="1"/>
  <rect x="6" y="3" width="9" height="1"/>
  <rect x="19" y="3" width="7" height="1"/>
  <rect x="5" y="4" width="8" height="1"/>
  <rect x="18" y="4" width="9" height="1"/>
  <rect x="4" y="5" width="8" height="1"/>
  <rect x="20" y="5" width="8" height="1"/>
  <rect x="3" y="6" width="8" height="1"/>
  <rect x="21" y="6" width="8" height="1"/>
  <rect x="2" y="7" width="8" height="1"/>
  <rect x="22" y="7" width="8" height="1"/>
  <rect x="2" y="8" width="8" height="1"/>
  <rect x="23" y="8" width="7" height="1"/>
  <rect x="1" y="9" width="8" height="1"/>
  <rect x="23" y="9" width="8" height="1"/>
  <rect x="1" y="10" width="8" height="1"/>
  <rect x="24" y="10" width="7" height="1"/>
  <rect x="1" y="11" width="7" height="1"/>
  <rect x="24" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="8" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="0" y="13" width="8" height="1"/>
  <rect x="24" y="13" width="8" height="1"/>
  <rect x="0" y="14" width="8" height="1"/>
  <rect x="24" y="14" width="8" height="1"/>
  <rect x="0" y="15" width="8" height="1"/>
  <rect x="25" y="15" width="7" height="1"/>
  <rect x="0" y="16" width="8" height="1"/>
  <rect x="25" y="16" width="7" height="1"/>
  <rect x="0" y="17" width="8" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="0" y="18" width="8" height="1"/>
  <rect x="24" y="18" width="8" height="1"/>
  <rect x="0" y="19" width="8" height="1"/>
  <rect x="24" y="19" width="8" height="1"/>
  <rect x="1" y="20" width="7" height="1"/>
  <rect x="24" y="20" width="7" height="1"/>
  <rect x="1" y="21" width="8" height="1"/>
  <rect x="24" y="21" width="7" height="1"/>
  <rect x="1" y="22" width="8" height="1"/>
  <rect x="23" y="22" width="8" height="1"/>
  <rect x="2" y="23" width="8" height="1"/>
  <rect x="23" y="23" width="7" height="1"/>
  <rect x="2" y="24" width="8" height="1"/>
  <rect x="22" y="24" width="8" height="1"/>
  <rect x="3" y="25" width="8" height="1"/>
  <rect x="21" y="25" width="8" height="1"/>
  <rect x="4" y="26" width="8" height="1"/>
  <rect x="20" y="26" width="8" height="1"/>
  <rect x="5" y="27" width="8" height="1"/>
  <rect x="18" y="27" width="9" height="1"/>
  <rect x="6" y="28" width="9" height="1"/>
  <rect x="19" y="28" width="7" height="1"/>
  <rect x="7" y="29" width="10" height="1"/>
  <rect x="23" y="29" width="1" height="1"/>
  <rect x="9" y="30" width="14" height="1"/>
  <rect x="12" y="31" width="8" height="1"/>
  </svg>
);

Opera.displayName = "Opera";
