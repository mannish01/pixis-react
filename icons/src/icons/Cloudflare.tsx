import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Cloudflare = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="9" width="6" height="1"/>
  <rect x="12" y="10" width="10" height="1"/>
  <rect x="11" y="11" width="12" height="1"/>
  <rect x="11" y="12" width="13" height="1"/>
  <rect x="7" y="13" width="2" height="1"/>
  <rect x="10" y="13" width="14" height="1"/>
  <rect x="5" y="14" width="20" height="1"/>
  <rect x="5" y="15" width="19" height="1"/>
  <rect x="25" y="15" width="3" height="1"/>
  <rect x="5" y="16" width="19" height="1"/>
  <rect x="25" y="16" width="5" height="1"/>
  <rect x="4" y="17" width="19" height="1"/>
  <rect x="25" y="17" width="6" height="1"/>
  <rect x="2" y="18" width="20" height="1"/>
  <rect x="25" y="18" width="6" height="1"/>
  <rect x="1" y="19" width="8" height="1"/>
  <rect x="29" y="19" width="3" height="1"/>
  <rect x="0" y="20" width="22" height="1"/>
  <rect x="25" y="20" width="7" height="1"/>
  <rect x="0" y="21" width="22" height="1"/>
  <rect x="23" y="21" width="9" height="1"/>
  <rect x="0" y="22" width="22" height="1"/>
  <rect x="23" y="22" width="9" height="1"/>
  </svg>
);

Cloudflare.displayName = "Cloudflare";
