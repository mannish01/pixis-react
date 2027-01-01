import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Tencent = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="1" width="2" height="1"/>
  <rect x="12" y="2" width="3" height="1"/>
  <rect x="12" y="3" width="5" height="1"/>
  <rect x="12" y="4" width="7" height="1"/>
  <rect x="12" y="5" width="8" height="1"/>
  <rect x="11" y="6" width="11" height="1"/>
  <rect x="0" y="7" width="23" height="1"/>
  <rect x="1" y="8" width="24" height="1"/>
  <rect x="1" y="9" width="26" height="1"/>
  <rect x="2" y="10" width="26" height="1"/>
  <rect x="2" y="11" width="28" height="1"/>
  <rect x="3" y="12" width="28" height="1"/>
  <rect x="10" y="13" width="7" height="1"/>
  <rect x="10" y="14" width="7" height="1"/>
  <rect x="9" y="15" width="8" height="1"/>
  <rect x="9" y="16" width="8" height="1"/>
  <rect x="9" y="17" width="7" height="1"/>
  <rect x="9" y="18" width="7" height="1"/>
  <rect x="9" y="19" width="7" height="1"/>
  <rect x="8" y="20" width="8" height="1"/>
  <rect x="8" y="21" width="8" height="1"/>
  <rect x="8" y="22" width="7" height="1"/>
  <rect x="8" y="23" width="7" height="1"/>
  <rect x="8" y="24" width="7" height="1"/>
  <rect x="7" y="25" width="8" height="1"/>
  <rect x="7" y="26" width="8" height="1"/>
  <rect x="7" y="27" width="7" height="1"/>
  <rect x="7" y="28" width="7" height="1"/>
  <rect x="7" y="29" width="7" height="1"/>
  <rect x="6" y="30" width="8" height="1"/>
  </svg>
);

Tencent.displayName = "Tencent";
