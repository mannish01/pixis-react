import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Harness = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
  <rect x="10" y="2" width="12" height="1"/>
  <rect x="9" y="3" width="14" height="1"/>
  <rect x="8" y="4" width="16" height="1"/>
  <rect x="7" y="5" width="7" height="1"/>
  <rect x="18" y="5" width="7" height="1"/>
  <rect x="6" y="6" width="7" height="1"/>
  <rect x="19" y="6" width="7" height="1"/>
  <rect x="5" y="7" width="7" height="1"/>
  <rect x="20" y="7" width="7" height="1"/>
  <rect x="4" y="8" width="8" height="1"/>
  <rect x="20" y="8" width="8" height="1"/>
  <rect x="3" y="9" width="10" height="1"/>
  <rect x="19" y="9" width="10" height="1"/>
  <rect x="2" y="10" width="12" height="1"/>
  <rect x="18" y="10" width="12" height="1"/>
  <rect x="2" y="11" width="13" height="1"/>
  <rect x="17" y="11" width="13" height="1"/>
  <rect x="1" y="12" width="6" height="1"/>
  <rect x="9" y="12" width="14" height="1"/>
  <rect x="25" y="12" width="6" height="1"/>
  <rect x="1" y="13" width="5" height="1"/>
  <rect x="10" y="13" width="12" height="1"/>
  <rect x="26" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="11" y="14" width="10" height="1"/>
  <rect x="27" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="12" y="15" width="8" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="12" y="16" width="8" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="11" y="17" width="10" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="0" y="18" width="6" height="1"/>
  <rect x="10" y="18" width="12" height="1"/>
  <rect x="26" y="18" width="5" height="1"/>
  <rect x="1" y="19" width="6" height="1"/>
  <rect x="9" y="19" width="14" height="1"/>
  <rect x="25" y="19" width="6" height="1"/>
  <rect x="2" y="20" width="13" height="1"/>
  <rect x="17" y="20" width="13" height="1"/>
  <rect x="2" y="21" width="12" height="1"/>
  <rect x="18" y="21" width="12" height="1"/>
  <rect x="3" y="22" width="10" height="1"/>
  <rect x="19" y="22" width="10" height="1"/>
  <rect x="4" y="23" width="8" height="1"/>
  <rect x="20" y="23" width="8" height="1"/>
  <rect x="5" y="24" width="7" height="1"/>
  <rect x="20" y="24" width="7" height="1"/>
  <rect x="6" y="25" width="7" height="1"/>
  <rect x="19" y="25" width="7" height="1"/>
  <rect x="7" y="26" width="7" height="1"/>
  <rect x="18" y="26" width="6" height="1"/>
  <rect x="8" y="27" width="15" height="1"/>
  <rect x="9" y="28" width="13" height="1"/>
  <rect x="10" y="29" width="11" height="1"/>
  <rect x="12" y="30" width="8" height="1"/>
  <rect x="14" y="31" width="4" height="1"/>
  </svg>
);

Harness.displayName = "Harness";
