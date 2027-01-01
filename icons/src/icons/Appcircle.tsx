import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Appcircle = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="13" width="3" height="1"/>
  <rect x="28" y="13" width="1" height="1"/>
  <rect x="1" y="14" width="4" height="1"/>
  <rect x="9" y="14" width="1" height="1"/>
  <rect x="12" y="14" width="2" height="1"/>
  <rect x="15" y="14" width="2" height="1"/>
  <rect x="19" y="14" width="2" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="26" y="14" width="1" height="1"/>
  <rect x="28" y="14" width="1" height="1"/>
  <rect x="30" y="14" width="1" height="1"/>
  <rect x="1" y="15" width="1" height="1"/>
  <rect x="4" y="15" width="2" height="1"/>
  <rect x="10" y="15" width="2" height="1"/>
  <rect x="14" y="15" width="2" height="1"/>
  <rect x="17" y="15" width="2" height="1"/>
  <rect x="22" y="15" width="2" height="1"/>
  <rect x="25" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="2" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="3" y="16" width="1" height="1"/>
  <rect x="5" y="16" width="1" height="1"/>
  <rect x="8" y="16" width="1" height="1"/>
  <rect x="10" y="16" width="2" height="1"/>
  <rect x="13" y="16" width="1" height="1"/>
  <rect x="15" y="16" width="1" height="1"/>
  <rect x="17" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="1" height="1"/>
  <rect x="22" y="16" width="2" height="1"/>
  <rect x="25" y="16" width="1" height="1"/>
  <rect x="28" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="4" y="17" width="3" height="1"/>
  <rect x="11" y="17" width="1" height="1"/>
  <rect x="15" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="3" height="1"/>
  <rect x="4" y="18" width="2" height="1"/>
  </svg>
);

Appcircle.displayName = "Appcircle";
