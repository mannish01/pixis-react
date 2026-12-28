import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Prettier = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="20" height="1"/>
  <rect x="3" y="1" width="18" height="1"/>
  <rect x="2" y="3" width="6" height="1"/>
  <rect x="10" y="3" width="17" height="1"/>
  <rect x="3" y="4" width="5" height="1"/>
  <rect x="11" y="4" width="15" height="1"/>
  <rect x="2" y="6" width="12" height="1"/>
  <rect x="16" y="6" width="7" height="1"/>
  <rect x="25" y="6" width="3" height="1"/>
  <rect x="3" y="7" width="11" height="1"/>
  <rect x="17" y="7" width="6" height="1"/>
  <rect x="26" y="7" width="2" height="1"/>
  <rect x="3" y="9" width="4" height="1"/>
  <rect x="9" y="9" width="2" height="1"/>
  <rect x="21" y="9" width="8" height="1"/>
  <rect x="3" y="10" width="3" height="1"/>
  <rect x="9" y="10" width="2" height="1"/>
  <rect x="21" y="10" width="8" height="1"/>
  <rect x="3" y="12" width="8" height="1"/>
  <rect x="21" y="12" width="8" height="1"/>
  <rect x="3" y="13" width="8" height="1"/>
  <rect x="21" y="13" width="8" height="1"/>
  <rect x="3" y="15" width="2" height="1"/>
  <rect x="7" y="15" width="6" height="1"/>
  <rect x="15" y="15" width="13" height="1"/>
  <rect x="3" y="16" width="2" height="1"/>
  <rect x="7" y="16" width="6" height="1"/>
  <rect x="15" y="16" width="13" height="1"/>
  <rect x="3" y="18" width="7" height="1"/>
  <rect x="12" y="18" width="7" height="1"/>
  <rect x="21" y="18" width="5" height="1"/>
  <rect x="3" y="19" width="7" height="1"/>
  <rect x="12" y="19" width="7" height="1"/>
  <rect x="21" y="19" width="5" height="1"/>
  <rect x="3" y="21" width="2" height="1"/>
  <rect x="7" y="21" width="15" height="1"/>
  <rect x="3" y="22" width="2" height="1"/>
  <rect x="7" y="22" width="15" height="1"/>
  <rect x="3" y="24" width="8" height="1"/>
  <rect x="2" y="25" width="9" height="1"/>
  <rect x="3" y="27" width="3" height="1"/>
  <rect x="9" y="27" width="2" height="1"/>
  <rect x="2" y="28" width="5" height="1"/>
  <rect x="9" y="28" width="2" height="1"/>
  <rect x="3" y="30" width="8" height="1"/>
  <rect x="2" y="31" width="9" height="1"/>
  </svg>
);

Prettier.displayName = "Prettier";
