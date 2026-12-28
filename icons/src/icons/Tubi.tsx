import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Tubi = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="11" width="2" height="1"/>
  <rect x="19" y="11" width="3" height="1"/>
  <rect x="1" y="12" width="4" height="1"/>
  <rect x="19" y="12" width="3" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="6" y="13" width="2" height="1"/>
  <rect x="9" y="13" width="4" height="1"/>
  <rect x="15" y="13" width="3" height="1"/>
  <rect x="19" y="13" width="3" height="1"/>
  <rect x="23" y="13" width="4" height="1"/>
  <rect x="29" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="13" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="19" y="14" width="8" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="13" height="1"/>
  <rect x="14" y="15" width="4" height="1"/>
  <rect x="19" y="15" width="4" height="1"/>
  <rect x="24" y="15" width="8" height="1"/>
  <rect x="1" y="16" width="4" height="1"/>
  <rect x="6" y="16" width="2" height="1"/>
  <rect x="9" y="16" width="4" height="1"/>
  <rect x="14" y="16" width="4" height="1"/>
  <rect x="19" y="16" width="3" height="1"/>
  <rect x="24" y="16" width="8" height="1"/>
  <rect x="1" y="17" width="4" height="1"/>
  <rect x="9" y="17" width="4" height="1"/>
  <rect x="14" y="17" width="4" height="1"/>
  <rect x="19" y="17" width="3" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="1" y="18" width="6" height="1"/>
  <rect x="9" y="18" width="9" height="1"/>
  <rect x="19" y="18" width="13" height="1"/>
  <rect x="2" y="19" width="5" height="1"/>
  <rect x="10" y="19" width="8" height="1"/>
  <rect x="19" y="19" width="8" height="1"/>
  <rect x="28" y="19" width="4" height="1"/>
  <rect x="4" y="20" width="2" height="1"/>
  <rect x="11" y="20" width="2" height="1"/>
  <rect x="24" y="20" width="2" height="1"/>
  </svg>
);

Tubi.displayName = "Tubi";
