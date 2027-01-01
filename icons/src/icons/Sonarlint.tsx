import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Sonarlint = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="23" y="12" width="1" height="1"/>
  <rect x="11" y="13" width="1" height="1"/>
  <rect x="15" y="13" width="1" height="1"/>
  <rect x="30" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="3" height="1"/>
  <rect x="4" y="14" width="4" height="1"/>
  <rect x="9" y="14" width="4" height="1"/>
  <rect x="14" y="14" width="1" height="1"/>
  <rect x="16" y="14" width="1" height="1"/>
  <rect x="18" y="14" width="4" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="25" y="14" width="1" height="1"/>
  <rect x="28" y="14" width="1" height="1"/>
  <rect x="30" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="4" y="15" width="1" height="1"/>
  <rect x="7" y="15" width="1" height="1"/>
  <rect x="9" y="15" width="1" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="14" y="15" width="6" height="1"/>
  <rect x="23" y="15" width="1" height="1"/>
  <rect x="25" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="1" height="1"/>
  <rect x="30" y="15" width="1" height="1"/>
  <rect x="2" y="16" width="3" height="1"/>
  <rect x="7" y="16" width="1" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="1" height="1"/>
  <rect x="16" y="16" width="4" height="1"/>
  <rect x="23" y="16" width="1" height="1"/>
  <rect x="25" y="16" width="1" height="1"/>
  <rect x="28" y="16" width="1" height="1"/>
  <rect x="30" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="3" height="1"/>
  <rect x="4" y="17" width="4" height="1"/>
  <rect x="9" y="17" width="1" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="6" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="25" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="30" y="17" width="1" height="1"/>
  <rect x="22" y="19" width="1" height="1"/>
  <rect x="25" y="19" width="1" height="1"/>
  <rect x="27" y="19" width="2" height="1"/>
  <rect x="30" y="19" width="1" height="1"/>
  </svg>
);

Sonarlint.displayName = "Sonarlint";
