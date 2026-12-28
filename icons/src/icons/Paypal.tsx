import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Paypal = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="0" width="14" height="1"/>
  <rect x="6" y="1" width="17" height="1"/>
  <rect x="6" y="2" width="18" height="1"/>
  <rect x="6" y="3" width="19" height="1"/>
  <rect x="6" y="4" width="19" height="1"/>
  <rect x="6" y="5" width="19" height="1"/>
  <rect x="5" y="6" width="7" height="1"/>
  <rect x="24" y="6" width="2" height="1"/>
  <rect x="5" y="7" width="7" height="1"/>
  <rect x="13" y="7" width="10" height="1"/>
  <rect x="5" y="8" width="7" height="1"/>
  <rect x="13" y="8" width="12" height="1"/>
  <rect x="26" y="8" width="1" height="1"/>
  <rect x="5" y="9" width="6" height="1"/>
  <rect x="13" y="9" width="11" height="1"/>
  <rect x="26" y="9" width="2" height="1"/>
  <rect x="5" y="10" width="6" height="1"/>
  <rect x="12" y="10" width="12" height="1"/>
  <rect x="25" y="10" width="4" height="1"/>
  <rect x="5" y="11" width="6" height="1"/>
  <rect x="12" y="11" width="11" height="1"/>
  <rect x="25" y="11" width="4" height="1"/>
  <rect x="5" y="12" width="6" height="1"/>
  <rect x="12" y="12" width="11" height="1"/>
  <rect x="24" y="12" width="5" height="1"/>
  <rect x="4" y="13" width="7" height="1"/>
  <rect x="12" y="13" width="10" height="1"/>
  <rect x="23" y="13" width="7" height="1"/>
  <rect x="4" y="14" width="7" height="1"/>
  <rect x="12" y="14" width="8" height="1"/>
  <rect x="22" y="14" width="8" height="1"/>
  <rect x="4" y="15" width="6" height="1"/>
  <rect x="21" y="15" width="8" height="1"/>
  <rect x="4" y="16" width="6" height="1"/>
  <rect x="18" y="16" width="11" height="1"/>
  <rect x="4" y="17" width="6" height="1"/>
  <rect x="11" y="17" width="18" height="1"/>
  <rect x="4" y="18" width="6" height="1"/>
  <rect x="11" y="18" width="17" height="1"/>
  <rect x="3" y="19" width="7" height="1"/>
  <rect x="11" y="19" width="16" height="1"/>
  <rect x="3" y="20" width="7" height="1"/>
  <rect x="11" y="20" width="15" height="1"/>
  <rect x="3" y="21" width="7" height="1"/>
  <rect x="11" y="21" width="14" height="1"/>
  <rect x="3" y="22" width="6" height="1"/>
  <rect x="11" y="22" width="11" height="1"/>
  <rect x="3" y="23" width="6" height="1"/>
  <rect x="10" y="23" width="7" height="1"/>
  <rect x="3" y="24" width="6" height="1"/>
  <rect x="10" y="24" width="7" height="1"/>
  <rect x="3" y="25" width="6" height="1"/>
  <rect x="10" y="25" width="7" height="1"/>
  <rect x="10" y="26" width="6" height="1"/>
  <rect x="10" y="27" width="6" height="1"/>
  <rect x="10" y="28" width="6" height="1"/>
  <rect x="9" y="29" width="7" height="1"/>
  <rect x="9" y="30" width="7" height="1"/>
  <rect x="9" y="31" width="7" height="1"/>
  </svg>
);

Paypal.displayName = "Paypal";
