import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Airbnb = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1"/>
  <rect x="12" y="1" width="8" height="1"/>
  <rect x="11" y="2" width="3" height="1"/>
  <rect x="18" y="2" width="3" height="1"/>
  <rect x="11" y="3" width="2" height="1"/>
  <rect x="19" y="3" width="2" height="1"/>
  <rect x="10" y="4" width="3" height="1"/>
  <rect x="19" y="4" width="3" height="1"/>
  <rect x="10" y="5" width="2" height="1"/>
  <rect x="20" y="5" width="2" height="1"/>
  <rect x="9" y="6" width="3" height="1"/>
  <rect x="20" y="6" width="3" height="1"/>
  <rect x="9" y="7" width="2" height="1"/>
  <rect x="21" y="7" width="2" height="1"/>
  <rect x="8" y="8" width="3" height="1"/>
  <rect x="21" y="8" width="3" height="1"/>
  <rect x="8" y="9" width="2" height="1"/>
  <rect x="22" y="9" width="2" height="1"/>
  <rect x="7" y="10" width="3" height="1"/>
  <rect x="22" y="10" width="3" height="1"/>
  <rect x="7" y="11" width="2" height="1"/>
  <rect x="23" y="11" width="2" height="1"/>
  <rect x="6" y="12" width="3" height="1"/>
  <rect x="13" y="12" width="6" height="1"/>
  <rect x="23" y="12" width="3" height="1"/>
  <rect x="6" y="13" width="2" height="1"/>
  <rect x="12" y="13" width="8" height="1"/>
  <rect x="24" y="13" width="2" height="1"/>
  <rect x="5" y="14" width="3" height="1"/>
  <rect x="11" y="14" width="3" height="1"/>
  <rect x="18" y="14" width="3" height="1"/>
  <rect x="24" y="14" width="3" height="1"/>
  <rect x="5" y="15" width="2" height="1"/>
  <rect x="11" y="15" width="2" height="1"/>
  <rect x="19" y="15" width="2" height="1"/>
  <rect x="25" y="15" width="2" height="1"/>
  <rect x="4" y="16" width="3" height="1"/>
  <rect x="11" y="16" width="2" height="1"/>
  <rect x="19" y="16" width="2" height="1"/>
  <rect x="25" y="16" width="3" height="1"/>
  <rect x="4" y="17" width="2" height="1"/>
  <rect x="11" y="17" width="2" height="1"/>
  <rect x="19" y="17" width="2" height="1"/>
  <rect x="26" y="17" width="2" height="1"/>
  <rect x="3" y="18" width="3" height="1"/>
  <rect x="11" y="18" width="2" height="1"/>
  <rect x="19" y="18" width="2" height="1"/>
  <rect x="26" y="18" width="3" height="1"/>
  <rect x="3" y="19" width="2" height="1"/>
  <rect x="11" y="19" width="2" height="1"/>
  <rect x="19" y="19" width="2" height="1"/>
  <rect x="27" y="19" width="2" height="1"/>
  <rect x="3" y="20" width="2" height="1"/>
  <rect x="11" y="20" width="3" height="1"/>
  <rect x="18" y="20" width="3" height="1"/>
  <rect x="27" y="20" width="3" height="1"/>
  <rect x="2" y="21" width="2" height="1"/>
  <rect x="12" y="21" width="2" height="1"/>
  <rect x="18" y="21" width="2" height="1"/>
  <rect x="28" y="21" width="2" height="1"/>
  <rect x="2" y="22" width="2" height="1"/>
  <rect x="12" y="22" width="3" height="1"/>
  <rect x="17" y="22" width="3" height="1"/>
  <rect x="28" y="22" width="2" height="1"/>
  <rect x="1" y="23" width="2" height="1"/>
  <rect x="13" y="23" width="2" height="1"/>
  <rect x="17" y="23" width="2" height="1"/>
  <rect x="29" y="23" width="2" height="1"/>
  <rect x="1" y="24" width="2" height="1"/>
  <rect x="14" y="24" width="4" height="1"/>
  <rect x="29" y="24" width="2" height="1"/>
  <rect x="1" y="25" width="2" height="1"/>
  <rect x="14" y="25" width="4" height="1"/>
  <rect x="29" y="25" width="2" height="1"/>
  <rect x="1" y="26" width="2" height="1"/>
  <rect x="14" y="26" width="4" height="1"/>
  <rect x="29" y="26" width="2" height="1"/>
  <rect x="2" y="27" width="2" height="1"/>
  <rect x="13" y="27" width="6" height="1"/>
  <rect x="28" y="27" width="2" height="1"/>
  <rect x="2" y="28" width="2" height="1"/>
  <rect x="12" y="28" width="3" height="1"/>
  <rect x="17" y="28" width="3" height="1"/>
  <rect x="27" y="28" width="3" height="1"/>
  <rect x="3" y="29" width="3" height="1"/>
  <rect x="10" y="29" width="4" height="1"/>
  <rect x="18" y="29" width="4" height="1"/>
  <rect x="26" y="29" width="3" height="1"/>
  <rect x="4" y="30" width="9" height="1"/>
  <rect x="19" y="30" width="9" height="1"/>
  <rect x="5" y="31" width="6" height="1"/>
  <rect x="21" y="31" width="6" height="1"/>
  </svg>
);

Airbnb.displayName = "Airbnb";
