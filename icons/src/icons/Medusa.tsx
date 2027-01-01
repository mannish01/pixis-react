import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Medusa = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="6" height="1"/>
  <rect x="11" y="1" width="10" height="1"/>
  <rect x="10" y="2" width="12" height="1"/>
  <rect x="8" y="3" width="16" height="1"/>
  <rect x="6" y="4" width="20" height="1"/>
  <rect x="5" y="5" width="23" height="1"/>
  <rect x="3" y="6" width="26" height="1"/>
  <rect x="3" y="7" width="27" height="1"/>
  <rect x="2" y="8" width="28" height="1"/>
  <rect x="2" y="9" width="10" height="1"/>
  <rect x="20" y="9" width="10" height="1"/>
  <rect x="1" y="10" width="10" height="1"/>
  <rect x="21" y="10" width="10" height="1"/>
  <rect x="1" y="11" width="9" height="1"/>
  <rect x="22" y="11" width="9" height="1"/>
  <rect x="1" y="12" width="8" height="1"/>
  <rect x="23" y="12" width="8" height="1"/>
  <rect x="1" y="13" width="8" height="1"/>
  <rect x="23" y="13" width="8" height="1"/>
  <rect x="1" y="14" width="8" height="1"/>
  <rect x="23" y="14" width="8" height="1"/>
  <rect x="1" y="15" width="7" height="1"/>
  <rect x="23" y="15" width="8" height="1"/>
  <rect x="1" y="16" width="7" height="1"/>
  <rect x="23" y="16" width="8" height="1"/>
  <rect x="1" y="17" width="8" height="1"/>
  <rect x="23" y="17" width="8" height="1"/>
  <rect x="1" y="18" width="8" height="1"/>
  <rect x="23" y="18" width="8" height="1"/>
  <rect x="1" y="19" width="8" height="1"/>
  <rect x="23" y="19" width="8" height="1"/>
  <rect x="1" y="20" width="9" height="1"/>
  <rect x="22" y="20" width="9" height="1"/>
  <rect x="1" y="21" width="10" height="1"/>
  <rect x="21" y="21" width="10" height="1"/>
  <rect x="2" y="22" width="10" height="1"/>
  <rect x="20" y="22" width="10" height="1"/>
  <rect x="2" y="23" width="28" height="1"/>
  <rect x="3" y="24" width="26" height="1"/>
  <rect x="3" y="25" width="26" height="1"/>
  <rect x="5" y="26" width="22" height="1"/>
  <rect x="6" y="27" width="20" height="1"/>
  <rect x="8" y="28" width="16" height="1"/>
  <rect x="10" y="29" width="12" height="1"/>
  <rect x="11" y="30" width="10" height="1"/>
  <rect x="13" y="31" width="6" height="1"/>
  </svg>
);

Medusa.displayName = "Medusa";
