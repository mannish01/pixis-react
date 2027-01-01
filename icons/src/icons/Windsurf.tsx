import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Windsurf = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="7" width="1" height="1"/>
  <rect x="13" y="7" width="4" height="1"/>
  <rect x="29" y="7" width="3" height="1"/>
  <rect x="0" y="8" width="2" height="1"/>
  <rect x="13" y="8" width="5" height="1"/>
  <rect x="29" y="8" width="3" height="1"/>
  <rect x="0" y="9" width="2" height="1"/>
  <rect x="12" y="9" width="7" height="1"/>
  <rect x="29" y="9" width="3" height="1"/>
  <rect x="0" y="10" width="3" height="1"/>
  <rect x="12" y="10" width="7" height="1"/>
  <rect x="28" y="10" width="4" height="1"/>
  <rect x="0" y="11" width="4" height="1"/>
  <rect x="12" y="11" width="8" height="1"/>
  <rect x="28" y="11" width="4" height="1"/>
  <rect x="0" y="12" width="4" height="1"/>
  <rect x="12" y="12" width="9" height="1"/>
  <rect x="28" y="12" width="4" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="12" y="13" width="9" height="1"/>
  <rect x="28" y="13" width="3" height="1"/>
  <rect x="1" y="14" width="5" height="1"/>
  <rect x="12" y="14" width="1" height="1"/>
  <rect x="17" y="14" width="5" height="1"/>
  <rect x="28" y="14" width="2" height="1"/>
  <rect x="2" y="15" width="5" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="18" y="15" width="5" height="1"/>
  <rect x="28" y="15" width="1" height="1"/>
  <rect x="2" y="16" width="5" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="4" height="1"/>
  <rect x="28" y="16" width="1" height="1"/>
  <rect x="3" y="17" width="5" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="19" y="17" width="5" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="4" y="18" width="9" height="1"/>
  <rect x="20" y="18" width="9" height="1"/>
  <rect x="4" y="19" width="9" height="1"/>
  <rect x="21" y="19" width="8" height="1"/>
  <rect x="5" y="20" width="8" height="1"/>
  <rect x="21" y="20" width="8" height="1"/>
  <rect x="6" y="21" width="7" height="1"/>
  <rect x="22" y="21" width="7" height="1"/>
  <rect x="7" y="22" width="6" height="1"/>
  <rect x="23" y="22" width="6" height="1"/>
  <rect x="7" y="23" width="6" height="1"/>
  <rect x="23" y="23" width="6" height="1"/>
  <rect x="8" y="24" width="4" height="1"/>
  <rect x="24" y="24" width="4" height="1"/>
  </svg>
);

Windsurf.displayName = "Windsurf";
