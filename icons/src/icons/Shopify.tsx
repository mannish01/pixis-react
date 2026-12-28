import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Shopify = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="3" height="1"/>
  <rect x="12" y="1" width="1" height="1"/>
  <rect x="15" y="1" width="4" height="1"/>
  <rect x="11" y="2" width="1" height="1"/>
  <rect x="14" y="2" width="5" height="1"/>
  <rect x="10" y="3" width="1" height="1"/>
  <rect x="13" y="3" width="2" height="1"/>
  <rect x="16" y="3" width="2" height="1"/>
  <rect x="19" y="3" width="1" height="1"/>
  <rect x="9" y="4" width="2" height="1"/>
  <rect x="13" y="4" width="1" height="1"/>
  <rect x="17" y="4" width="1" height="1"/>
  <rect x="19" y="4" width="3" height="1"/>
  <rect x="9" y="5" width="1" height="1"/>
  <rect x="12" y="5" width="2" height="1"/>
  <rect x="16" y="5" width="7" height="1"/>
  <rect x="9" y="6" width="1" height="1"/>
  <rect x="12" y="6" width="15" height="1"/>
  <rect x="8" y="7" width="19" height="1"/>
  <rect x="6" y="8" width="21" height="1"/>
  <rect x="4" y="9" width="23" height="1"/>
  <rect x="4" y="10" width="23" height="1"/>
  <rect x="4" y="11" width="7" height="1"/>
  <rect x="17" y="11" width="10" height="1"/>
  <rect x="4" y="12" width="6" height="1"/>
  <rect x="17" y="12" width="10" height="1"/>
  <rect x="4" y="13" width="5" height="1"/>
  <rect x="16" y="13" width="12" height="1"/>
  <rect x="4" y="14" width="4" height="1"/>
  <rect x="16" y="14" width="12" height="1"/>
  <rect x="4" y="15" width="4" height="1"/>
  <rect x="11" y="15" width="17" height="1"/>
  <rect x="4" y="16" width="4" height="1"/>
  <rect x="11" y="16" width="17" height="1"/>
  <rect x="3" y="17" width="5" height="1"/>
  <rect x="12" y="17" width="16" height="1"/>
  <rect x="3" y="18" width="5" height="1"/>
  <rect x="14" y="18" width="14" height="1"/>
  <rect x="3" y="19" width="6" height="1"/>
  <rect x="15" y="19" width="14" height="1"/>
  <rect x="3" y="20" width="7" height="1"/>
  <rect x="15" y="20" width="14" height="1"/>
  <rect x="3" y="21" width="8" height="1"/>
  <rect x="16" y="21" width="13" height="1"/>
  <rect x="3" y="22" width="8" height="1"/>
  <rect x="16" y="22" width="13" height="1"/>
  <rect x="3" y="23" width="4" height="1"/>
  <rect x="9" y="23" width="2" height="1"/>
  <rect x="15" y="23" width="14" height="1"/>
  <rect x="2" y="24" width="5" height="1"/>
  <rect x="15" y="24" width="14" height="1"/>
  <rect x="2" y="25" width="5" height="1"/>
  <rect x="15" y="25" width="14" height="1"/>
  <rect x="2" y="26" width="6" height="1"/>
  <rect x="13" y="26" width="17" height="1"/>
  <rect x="2" y="27" width="28" height="1"/>
  <rect x="2" y="28" width="28" height="1"/>
  <rect x="7" y="29" width="23" height="1"/>
  <rect x="12" y="30" width="15" height="1"/>
  <rect x="17" y="31" width="6" height="1"/>
  </svg>
);

Shopify.displayName = "Shopify";
