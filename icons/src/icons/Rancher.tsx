import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Rancher = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="19" y="9" width="1" height="1"/>
  <rect x="31" y="9" width="1" height="1"/>
  <rect x="3" y="10" width="15" height="1"/>
  <rect x="19" y="10" width="9" height="1"/>
  <rect x="31" y="10" width="1" height="1"/>
  <rect x="2" y="11" width="16" height="1"/>
  <rect x="19" y="11" width="9" height="1"/>
  <rect x="29" y="11" width="3" height="1"/>
  <rect x="1" y="12" width="17" height="1"/>
  <rect x="19" y="12" width="13" height="1"/>
  <rect x="1" y="13" width="18" height="1"/>
  <rect x="22" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="28" height="1"/>
  <rect x="3" y="15" width="25" height="1"/>
  <rect x="3" y="16" width="19" height="1"/>
  <rect x="23" y="16" width="5" height="1"/>
  <rect x="3" y="17" width="19" height="1"/>
  <rect x="23" y="17" width="5" height="1"/>
  <rect x="3" y="18" width="19" height="1"/>
  <rect x="23" y="18" width="5" height="1"/>
  <rect x="3" y="19" width="5" height="1"/>
  <rect x="20" y="19" width="5" height="1"/>
  <rect x="3" y="20" width="5" height="1"/>
  <rect x="20" y="20" width="5" height="1"/>
  <rect x="3" y="21" width="5" height="1"/>
  <rect x="20" y="21" width="5" height="1"/>
  <rect x="3" y="22" width="5" height="1"/>
  <rect x="20" y="22" width="5" height="1"/>
  <rect x="4" y="23" width="3" height="1"/>
  <rect x="21" y="23" width="4" height="1"/>
  </svg>
);

Rancher.displayName = "Rancher";
