import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Pixabay = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="0" width="30" height="1"/>
  <rect x="0" y="1" width="32" height="1"/>
  <rect x="0" y="2" width="32" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="8" height="1"/>
  <rect x="11" y="7" width="6" height="1"/>
  <rect x="20" y="7" width="5" height="1"/>
  <rect x="28" y="7" width="4" height="1"/>
  <rect x="0" y="8" width="6" height="1"/>
  <rect x="13" y="8" width="4" height="1"/>
  <rect x="20" y="8" width="4" height="1"/>
  <rect x="28" y="8" width="4" height="1"/>
  <rect x="0" y="9" width="5" height="1"/>
  <rect x="14" y="9" width="4" height="1"/>
  <rect x="21" y="9" width="2" height="1"/>
  <rect x="27" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="4" height="1"/>
  <rect x="7" y="10" width="5" height="1"/>
  <rect x="15" y="10" width="4" height="1"/>
  <rect x="22" y="10" width="1" height="1"/>
  <rect x="26" y="10" width="6" height="1"/>
  <rect x="0" y="11" width="4" height="1"/>
  <rect x="6" y="11" width="7" height="1"/>
  <rect x="15" y="11" width="4" height="1"/>
  <rect x="25" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="3" height="1"/>
  <rect x="6" y="12" width="7" height="1"/>
  <rect x="16" y="12" width="4" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="0" y="13" width="3" height="1"/>
  <rect x="6" y="13" width="7" height="1"/>
  <rect x="16" y="13" width="4" height="1"/>
  <rect x="24" y="13" width="8" height="1"/>
  <rect x="0" y="14" width="3" height="1"/>
  <rect x="6" y="14" width="7" height="1"/>
  <rect x="16" y="14" width="4" height="1"/>
  <rect x="25" y="14" width="7" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="6" y="15" width="7" height="1"/>
  <rect x="15" y="15" width="4" height="1"/>
  <rect x="25" y="15" width="7" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="6" height="1"/>
  <rect x="15" y="16" width="3" height="1"/>
  <rect x="22" y="16" width="1" height="1"/>
  <rect x="26" y="16" width="6" height="1"/>
  <rect x="0" y="17" width="3" height="1"/>
  <rect x="14" y="17" width="4" height="1"/>
  <rect x="21" y="17" width="3" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="0" y="18" width="3" height="1"/>
  <rect x="13" y="18" width="4" height="1"/>
  <rect x="20" y="18" width="4" height="1"/>
  <rect x="28" y="18" width="4" height="1"/>
  <rect x="0" y="19" width="3" height="1"/>
  <rect x="12" y="19" width="4" height="1"/>
  <rect x="20" y="19" width="5" height="1"/>
  <rect x="28" y="19" width="4" height="1"/>
  <rect x="0" y="20" width="3" height="1"/>
  <rect x="6" y="20" width="26" height="1"/>
  <rect x="0" y="21" width="3" height="1"/>
  <rect x="6" y="21" width="26" height="1"/>
  <rect x="0" y="22" width="3" height="1"/>
  <rect x="6" y="22" width="26" height="1"/>
  <rect x="0" y="23" width="3" height="1"/>
  <rect x="6" y="23" width="26" height="1"/>
  <rect x="0" y="24" width="3" height="1"/>
  <rect x="6" y="24" width="26" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="0" y="28" width="32" height="1"/>
  <rect x="0" y="29" width="32" height="1"/>
  <rect x="0" y="30" width="32" height="1"/>
  <rect x="1" y="31" width="30" height="1"/>
  </svg>
);

Pixabay.displayName = "Pixabay";
