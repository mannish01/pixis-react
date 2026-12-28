import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Apple = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="20" y="0" width="2" height="1"/>
  <rect x="19" y="1" width="3" height="1"/>
  <rect x="18" y="2" width="4" height="1"/>
  <rect x="17" y="3" width="5" height="1"/>
  <rect x="16" y="4" width="5" height="1"/>
  <rect x="16" y="5" width="4" height="1"/>
  <rect x="16" y="6" width="3" height="1"/>
  <rect x="8" y="8" width="6" height="1"/>
  <rect x="18" y="8" width="7" height="1"/>
  <rect x="6" y="9" width="21" height="1"/>
  <rect x="5" y="10" width="23" height="1"/>
  <rect x="5" y="11" width="22" height="1"/>
  <rect x="4" y="12" width="22" height="1"/>
  <rect x="4" y="13" width="22" height="1"/>
  <rect x="3" y="14" width="22" height="1"/>
  <rect x="3" y="15" width="22" height="1"/>
  <rect x="3" y="16" width="22" height="1"/>
  <rect x="3" y="17" width="22" height="1"/>
  <rect x="3" y="18" width="22" height="1"/>
  <rect x="3" y="19" width="22" height="1"/>
  <rect x="3" y="20" width="23" height="1"/>
  <rect x="4" y="21" width="22" height="1"/>
  <rect x="4" y="22" width="23" height="1"/>
  <rect x="4" y="23" width="25" height="1"/>
  <rect x="4" y="24" width="25" height="1"/>
  <rect x="5" y="25" width="23" height="1"/>
  <rect x="5" y="26" width="23" height="1"/>
  <rect x="6" y="27" width="21" height="1"/>
  <rect x="7" y="28" width="19" height="1"/>
  <rect x="7" y="29" width="19" height="1"/>
  <rect x="8" y="30" width="17" height="1"/>
  <rect x="10" y="31" width="3" height="1"/>
  <rect x="20" y="31" width="4" height="1"/>
  </svg>
);

Apple.displayName = "Apple";
