import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Sourcetree = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1"/>
  <rect x="10" y="1" width="12" height="1"/>
  <rect x="8" y="2" width="16" height="1"/>
  <rect x="7" y="3" width="18" height="1"/>
  <rect x="6" y="4" width="20" height="1"/>
  <rect x="6" y="5" width="20" height="1"/>
  <rect x="5" y="6" width="22" height="1"/>
  <rect x="4" y="7" width="24" height="1"/>
  <rect x="4" y="8" width="11" height="1"/>
  <rect x="17" y="8" width="11" height="1"/>
  <rect x="4" y="9" width="9" height="1"/>
  <rect x="19" y="9" width="9" height="1"/>
  <rect x="4" y="10" width="8" height="1"/>
  <rect x="20" y="10" width="8" height="1"/>
  <rect x="3" y="11" width="9" height="1"/>
  <rect x="20" y="11" width="9" height="1"/>
  <rect x="3" y="12" width="9" height="1"/>
  <rect x="20" y="12" width="9" height="1"/>
  <rect x="3" y="13" width="9" height="1"/>
  <rect x="20" y="13" width="9" height="1"/>
  <rect x="3" y="14" width="9" height="1"/>
  <rect x="20" y="14" width="9" height="1"/>
  <rect x="4" y="15" width="9" height="1"/>
  <rect x="19" y="15" width="9" height="1"/>
  <rect x="4" y="16" width="10" height="1"/>
  <rect x="18" y="16" width="10" height="1"/>
  <rect x="4" y="17" width="24" height="1"/>
  <rect x="5" y="18" width="22" height="1"/>
  <rect x="5" y="19" width="22" height="1"/>
  <rect x="6" y="20" width="20" height="1"/>
  <rect x="7" y="21" width="18" height="1"/>
  <rect x="8" y="22" width="16" height="1"/>
  <rect x="9" y="23" width="14" height="1"/>
  <rect x="11" y="24" width="10" height="1"/>
  <rect x="12" y="25" width="8" height="1"/>
  <rect x="12" y="26" width="8" height="1"/>
  <rect x="12" y="27" width="8" height="1"/>
  <rect x="12" y="28" width="8" height="1"/>
  <rect x="12" y="29" width="8" height="1"/>
  <rect x="12" y="30" width="8" height="1"/>
  <rect x="12" y="31" width="8" height="1"/>
  </svg>
);

Sourcetree.displayName = "Sourcetree";
