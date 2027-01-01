import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Helm = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="0" width="1" height="1"/>
  <rect x="15" y="1" width="2" height="1"/>
  <rect x="15" y="2" width="3" height="1"/>
  <rect x="7" y="3" width="1" height="1"/>
  <rect x="15" y="3" width="3" height="1"/>
  <rect x="25" y="3" width="1" height="1"/>
  <rect x="7" y="4" width="2" height="1"/>
  <rect x="15" y="4" width="2" height="1"/>
  <rect x="24" y="4" width="2" height="1"/>
  <rect x="7" y="5" width="3" height="1"/>
  <rect x="12" y="5" width="8" height="1"/>
  <rect x="23" y="5" width="3" height="1"/>
  <rect x="8" y="6" width="17" height="1"/>
  <rect x="8" y="7" width="4" height="1"/>
  <rect x="20" y="7" width="4" height="1"/>
  <rect x="8" y="8" width="3" height="1"/>
  <rect x="22" y="8" width="2" height="1"/>
  <rect x="7" y="9" width="2" height="1"/>
  <rect x="23" y="9" width="2" height="1"/>
  <rect x="2" y="13" width="2" height="1"/>
  <rect x="6" y="13" width="2" height="1"/>
  <rect x="10" y="13" width="4" height="1"/>
  <rect x="16" y="13" width="2" height="1"/>
  <rect x="23" y="13" width="1" height="1"/>
  <rect x="28" y="13" width="2" height="1"/>
  <rect x="2" y="14" width="2" height="1"/>
  <rect x="6" y="14" width="2" height="1"/>
  <rect x="10" y="14" width="2" height="1"/>
  <rect x="16" y="14" width="2" height="1"/>
  <rect x="23" y="14" width="3" height="1"/>
  <rect x="27" y="14" width="3" height="1"/>
  <rect x="2" y="15" width="6" height="1"/>
  <rect x="10" y="15" width="4" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="23" y="15" width="7" height="1"/>
  <rect x="2" y="16" width="6" height="1"/>
  <rect x="10" y="16" width="4" height="1"/>
  <rect x="16" y="16" width="2" height="1"/>
  <rect x="23" y="16" width="4" height="1"/>
  <rect x="28" y="16" width="2" height="1"/>
  <rect x="2" y="17" width="2" height="1"/>
  <rect x="6" y="17" width="2" height="1"/>
  <rect x="10" y="17" width="2" height="1"/>
  <rect x="16" y="17" width="2" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="2" height="1"/>
  <rect x="2" y="18" width="2" height="1"/>
  <rect x="6" y="18" width="2" height="1"/>
  <rect x="10" y="18" width="4" height="1"/>
  <rect x="16" y="18" width="5" height="1"/>
  <rect x="23" y="18" width="1" height="1"/>
  <rect x="28" y="18" width="2" height="1"/>
  <rect x="7" y="22" width="2" height="1"/>
  <rect x="23" y="22" width="2" height="1"/>
  <rect x="8" y="23" width="3" height="1"/>
  <rect x="22" y="23" width="2" height="1"/>
  <rect x="8" y="24" width="4" height="1"/>
  <rect x="20" y="24" width="4" height="1"/>
  <rect x="8" y="25" width="17" height="1"/>
  <rect x="7" y="26" width="3" height="1"/>
  <rect x="12" y="26" width="8" height="1"/>
  <rect x="23" y="26" width="3" height="1"/>
  <rect x="7" y="27" width="2" height="1"/>
  <rect x="15" y="27" width="2" height="1"/>
  <rect x="24" y="27" width="2" height="1"/>
  <rect x="7" y="28" width="1" height="1"/>
  <rect x="15" y="28" width="3" height="1"/>
  <rect x="25" y="28" width="1" height="1"/>
  <rect x="15" y="29" width="3" height="1"/>
  <rect x="15" y="30" width="2" height="1"/>
  <rect x="16" y="31" width="1" height="1"/>
  </svg>
);

Helm.displayName = "Helm";
