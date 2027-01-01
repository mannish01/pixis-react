import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Kiro = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="7" height="1"/>
  <rect x="12" y="1" width="11" height="1"/>
  <rect x="10" y="2" width="14" height="1"/>
  <rect x="9" y="3" width="16" height="1"/>
  <rect x="8" y="4" width="18" height="1"/>
  <rect x="8" y="5" width="19" height="1"/>
  <rect x="7" y="6" width="21" height="1"/>
  <rect x="7" y="7" width="21" height="1"/>
  <rect x="6" y="8" width="22" height="1"/>
  <rect x="6" y="9" width="10" height="1"/>
  <rect x="19" y="9" width="3" height="1"/>
  <rect x="24" y="9" width="5" height="1"/>
  <rect x="6" y="10" width="10" height="1"/>
  <rect x="19" y="10" width="2" height="1"/>
  <rect x="24" y="10" width="5" height="1"/>
  <rect x="6" y="11" width="10" height="1"/>
  <rect x="19" y="11" width="2" height="1"/>
  <rect x="25" y="11" width="4" height="1"/>
  <rect x="6" y="12" width="10" height="1"/>
  <rect x="19" y="12" width="2" height="1"/>
  <rect x="24" y="12" width="5" height="1"/>
  <rect x="6" y="13" width="11" height="1"/>
  <rect x="18" y="13" width="4" height="1"/>
  <rect x="24" y="13" width="5" height="1"/>
  <rect x="5" y="14" width="24" height="1"/>
  <rect x="5" y="15" width="24" height="1"/>
  <rect x="5" y="16" width="24" height="1"/>
  <rect x="5" y="17" width="24" height="1"/>
  <rect x="5" y="18" width="24" height="1"/>
  <rect x="4" y="19" width="25" height="1"/>
  <rect x="4" y="20" width="25" height="1"/>
  <rect x="3" y="21" width="25" height="1"/>
  <rect x="3" y="22" width="25" height="1"/>
  <rect x="3" y="23" width="25" height="1"/>
  <rect x="3" y="24" width="24" height="1"/>
  <rect x="8" y="25" width="19" height="1"/>
  <rect x="7" y="26" width="20" height="1"/>
  <rect x="7" y="27" width="19" height="1"/>
  <rect x="7" y="28" width="18" height="1"/>
  <rect x="7" y="29" width="17" height="1"/>
  <rect x="8" y="30" width="8" height="1"/>
  <rect x="17" y="30" width="6" height="1"/>
  <rect x="9" y="31" width="5" height="1"/>
  <rect x="18" y="31" width="4" height="1"/>
  </svg>
);

Kiro.displayName = "Kiro";
