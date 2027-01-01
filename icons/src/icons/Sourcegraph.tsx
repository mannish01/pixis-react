import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Sourcegraph = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="3" height="1"/>
  <rect x="10" y="1" width="5" height="1"/>
  <rect x="9" y="2" width="7" height="1"/>
  <rect x="9" y="3" width="7" height="1"/>
  <rect x="23" y="3" width="3" height="1"/>
  <rect x="10" y="4" width="6" height="1"/>
  <rect x="22" y="4" width="5" height="1"/>
  <rect x="10" y="5" width="6" height="1"/>
  <rect x="21" y="5" width="7" height="1"/>
  <rect x="10" y="6" width="7" height="1"/>
  <rect x="20" y="6" width="8" height="1"/>
  <rect x="10" y="7" width="7" height="1"/>
  <rect x="19" y="7" width="9" height="1"/>
  <rect x="11" y="8" width="6" height="1"/>
  <rect x="18" y="8" width="9" height="1"/>
  <rect x="1" y="9" width="6" height="1"/>
  <rect x="11" y="9" width="15" height="1"/>
  <rect x="1" y="10" width="9" height="1"/>
  <rect x="11" y="10" width="14" height="1"/>
  <rect x="0" y="11" width="24" height="1"/>
  <rect x="0" y="12" width="23" height="1"/>
  <rect x="1" y="13" width="22" height="1"/>
  <rect x="2" y="14" width="20" height="1"/>
  <rect x="4" y="15" width="21" height="1"/>
  <rect x="7" y="16" width="21" height="1"/>
  <rect x="10" y="17" width="20" height="1"/>
  <rect x="9" y="18" width="22" height="1"/>
  <rect x="9" y="19" width="23" height="1"/>
  <rect x="8" y="20" width="24" height="1"/>
  <rect x="7" y="21" width="14" height="1"/>
  <rect x="22" y="21" width="9" height="1"/>
  <rect x="6" y="22" width="15" height="1"/>
  <rect x="25" y="22" width="6" height="1"/>
  <rect x="5" y="23" width="9" height="1"/>
  <rect x="15" y="23" width="6" height="1"/>
  <rect x="4" y="24" width="9" height="1"/>
  <rect x="15" y="24" width="7" height="1"/>
  <rect x="4" y="25" width="8" height="1"/>
  <rect x="15" y="25" width="7" height="1"/>
  <rect x="4" y="26" width="7" height="1"/>
  <rect x="16" y="26" width="6" height="1"/>
  <rect x="5" y="27" width="5" height="1"/>
  <rect x="16" y="27" width="6" height="1"/>
  <rect x="6" y="28" width="3" height="1"/>
  <rect x="16" y="28" width="7" height="1"/>
  <rect x="16" y="29" width="7" height="1"/>
  <rect x="17" y="30" width="5" height="1"/>
  <rect x="18" y="31" width="3" height="1"/>
  </svg>
);

Sourcegraph.displayName = "Sourcegraph";
