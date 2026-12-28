import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Youtube = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="5" width="26" height="1"/>
  <rect x="2" y="6" width="28" height="1"/>
  <rect x="1" y="7" width="30" height="1"/>
  <rect x="1" y="8" width="30" height="1"/>
  <rect x="0" y="9" width="32" height="1"/>
  <rect x="0" y="10" width="32" height="1"/>
  <rect x="0" y="11" width="32" height="1"/>
  <rect x="0" y="12" width="13" height="1"/>
  <rect x="15" y="12" width="17" height="1"/>
  <rect x="0" y="13" width="13" height="1"/>
  <rect x="17" y="13" width="15" height="1"/>
  <rect x="0" y="14" width="13" height="1"/>
  <rect x="18" y="14" width="14" height="1"/>
  <rect x="0" y="15" width="13" height="1"/>
  <rect x="20" y="15" width="12" height="1"/>
  <rect x="0" y="16" width="13" height="1"/>
  <rect x="20" y="16" width="12" height="1"/>
  <rect x="0" y="17" width="13" height="1"/>
  <rect x="18" y="17" width="14" height="1"/>
  <rect x="0" y="18" width="13" height="1"/>
  <rect x="17" y="18" width="15" height="1"/>
  <rect x="0" y="19" width="13" height="1"/>
  <rect x="15" y="19" width="17" height="1"/>
  <rect x="0" y="20" width="32" height="1"/>
  <rect x="0" y="21" width="32" height="1"/>
  <rect x="0" y="22" width="32" height="1"/>
  <rect x="1" y="23" width="30" height="1"/>
  <rect x="1" y="24" width="30" height="1"/>
  <rect x="2" y="25" width="28" height="1"/>
  <rect x="3" y="26" width="26" height="1"/>
  </svg>
);

Youtube.displayName = "Youtube";
