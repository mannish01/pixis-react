import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Bootstrap = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="3" width="20" height="1"/>
  <rect x="4" y="4" width="24" height="1"/>
  <rect x="4" y="5" width="24" height="1"/>
  <rect x="4" y="6" width="24" height="1"/>
  <rect x="4" y="7" width="24" height="1"/>
  <rect x="4" y="8" width="24" height="1"/>
  <rect x="3" y="9" width="9" height="1"/>
  <rect x="19" y="9" width="10" height="1"/>
  <rect x="3" y="10" width="8" height="1"/>
  <rect x="20" y="10" width="9" height="1"/>
  <rect x="3" y="11" width="8" height="1"/>
  <rect x="14" y="11" width="4" height="1"/>
  <rect x="21" y="11" width="8" height="1"/>
  <rect x="3" y="12" width="8" height="1"/>
  <rect x="14" y="12" width="5" height="1"/>
  <rect x="21" y="12" width="8" height="1"/>
  <rect x="2" y="13" width="9" height="1"/>
  <rect x="14" y="13" width="5" height="1"/>
  <rect x="21" y="13" width="9" height="1"/>
  <rect x="2" y="14" width="9" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="20" y="14" width="10" height="1"/>
  <rect x="0" y="15" width="11" height="1"/>
  <rect x="19" y="15" width="13" height="1"/>
  <rect x="0" y="16" width="11" height="1"/>
  <rect x="21" y="16" width="11" height="1"/>
  <rect x="2" y="17" width="9" height="1"/>
  <rect x="14" y="17" width="5" height="1"/>
  <rect x="21" y="17" width="9" height="1"/>
  <rect x="2" y="18" width="9" height="1"/>
  <rect x="14" y="18" width="5" height="1"/>
  <rect x="22" y="18" width="8" height="1"/>
  <rect x="3" y="19" width="8" height="1"/>
  <rect x="14" y="19" width="5" height="1"/>
  <rect x="22" y="19" width="7" height="1"/>
  <rect x="3" y="20" width="8" height="1"/>
  <rect x="14" y="20" width="5" height="1"/>
  <rect x="21" y="20" width="8" height="1"/>
  <rect x="3" y="21" width="8" height="1"/>
  <rect x="21" y="21" width="8" height="1"/>
  <rect x="3" y="22" width="9" height="1"/>
  <rect x="19" y="22" width="10" height="1"/>
  <rect x="4" y="23" width="24" height="1"/>
  <rect x="4" y="24" width="24" height="1"/>
  <rect x="4" y="25" width="24" height="1"/>
  <rect x="4" y="26" width="24" height="1"/>
  <rect x="4" y="27" width="24" height="1"/>
  <rect x="6" y="28" width="20" height="1"/>
  </svg>
);

Bootstrap.displayName = "Bootstrap";
