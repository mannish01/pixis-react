import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Wire = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="11" width="1" height="1"/>
  <rect x="5" y="11" width="1" height="1"/>
  <rect x="7" y="11" width="1" height="1"/>
  <rect x="12" y="11" width="1" height="1"/>
  <rect x="15" y="11" width="1" height="1"/>
  <rect x="21" y="11" width="2" height="1"/>
  <rect x="27" y="11" width="3" height="1"/>
  <rect x="0" y="12" width="1" height="1"/>
  <rect x="5" y="12" width="1" height="1"/>
  <rect x="7" y="12" width="1" height="1"/>
  <rect x="12" y="12" width="1" height="1"/>
  <rect x="15" y="12" width="1" height="1"/>
  <rect x="19" y="12" width="2" height="1"/>
  <rect x="31" y="12" width="1" height="1"/>
  <rect x="0" y="13" width="1" height="1"/>
  <rect x="5" y="13" width="1" height="1"/>
  <rect x="7" y="13" width="1" height="1"/>
  <rect x="12" y="13" width="1" height="1"/>
  <rect x="15" y="13" width="1" height="1"/>
  <rect x="19" y="13" width="1" height="1"/>
  <rect x="30" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="5" y="14" width="1" height="1"/>
  <rect x="7" y="14" width="1" height="1"/>
  <rect x="12" y="14" width="1" height="1"/>
  <rect x="15" y="14" width="1" height="1"/>
  <rect x="29" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="7" y="15" width="1" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="15" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="1" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="5" y="16" width="1" height="1"/>
  <rect x="7" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="15" y="16" width="1" height="1"/>
  <rect x="27" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="1" height="1"/>
  <rect x="5" y="17" width="1" height="1"/>
  <rect x="7" y="17" width="1" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="15" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="26" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="1" height="1"/>
  <rect x="5" y="18" width="1" height="1"/>
  <rect x="7" y="18" width="1" height="1"/>
  <rect x="12" y="18" width="1" height="1"/>
  <rect x="15" y="18" width="1" height="1"/>
  <rect x="23" y="18" width="1" height="1"/>
  <rect x="25" y="18" width="1" height="1"/>
  <rect x="1" y="19" width="1" height="1"/>
  <rect x="6" y="19" width="1" height="1"/>
  <rect x="12" y="19" width="1" height="1"/>
  <rect x="15" y="19" width="1" height="1"/>
  <rect x="24" y="19" width="1" height="1"/>
  <rect x="2" y="20" width="1" height="1"/>
  <rect x="5" y="20" width="3" height="1"/>
  <rect x="10" y="20" width="2" height="1"/>
  <rect x="15" y="20" width="1" height="1"/>
  <rect x="25" y="20" width="2" height="1"/>
  <rect x="29" y="20" width="2" height="1"/>
  </svg>
);

Wire.displayName = "Wire";
