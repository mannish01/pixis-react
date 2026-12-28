import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CashApp = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="0" width="22" height="1"/>
  <rect x="3" y="1" width="26" height="1"/>
  <rect x="2" y="2" width="28" height="1"/>
  <rect x="1" y="3" width="30" height="1"/>
  <rect x="1" y="4" width="30" height="1"/>
  <rect x="0" y="5" width="17" height="1"/>
  <rect x="20" y="5" width="12" height="1"/>
  <rect x="0" y="6" width="16" height="1"/>
  <rect x="20" y="6" width="12" height="1"/>
  <rect x="0" y="7" width="16" height="1"/>
  <rect x="20" y="7" width="12" height="1"/>
  <rect x="0" y="8" width="13" height="1"/>
  <rect x="21" y="8" width="11" height="1"/>
  <rect x="0" y="9" width="12" height="1"/>
  <rect x="23" y="9" width="9" height="1"/>
  <rect x="0" y="10" width="11" height="1"/>
  <rect x="23" y="10" width="9" height="1"/>
  <rect x="0" y="11" width="11" height="1"/>
  <rect x="14" y="11" width="6" height="1"/>
  <rect x="23" y="11" width="9" height="1"/>
  <rect x="0" y="12" width="10" height="1"/>
  <rect x="14" y="12" width="18" height="1"/>
  <rect x="0" y="13" width="11" height="1"/>
  <rect x="15" y="13" width="17" height="1"/>
  <rect x="0" y="14" width="11" height="1"/>
  <rect x="18" y="14" width="14" height="1"/>
  <rect x="0" y="15" width="12" height="1"/>
  <rect x="20" y="15" width="12" height="1"/>
  <rect x="0" y="16" width="13" height="1"/>
  <rect x="21" y="16" width="11" height="1"/>
  <rect x="0" y="17" width="15" height="1"/>
  <rect x="22" y="17" width="10" height="1"/>
  <rect x="0" y="18" width="18" height="1"/>
  <rect x="22" y="18" width="10" height="1"/>
  <rect x="0" y="19" width="18" height="1"/>
  <rect x="22" y="19" width="10" height="1"/>
  <rect x="0" y="20" width="9" height="1"/>
  <rect x="12" y="20" width="6" height="1"/>
  <rect x="22" y="20" width="10" height="1"/>
  <rect x="0" y="21" width="9" height="1"/>
  <rect x="22" y="21" width="10" height="1"/>
  <rect x="0" y="22" width="9" height="1"/>
  <rect x="21" y="22" width="11" height="1"/>
  <rect x="0" y="23" width="11" height="1"/>
  <rect x="20" y="23" width="12" height="1"/>
  <rect x="0" y="24" width="12" height="1"/>
  <rect x="16" y="24" width="16" height="1"/>
  <rect x="0" y="25" width="12" height="1"/>
  <rect x="16" y="25" width="16" height="1"/>
  <rect x="0" y="26" width="13" height="1"/>
  <rect x="15" y="26" width="17" height="1"/>
  <rect x="1" y="27" width="30" height="1"/>
  <rect x="1" y="28" width="30" height="1"/>
  <rect x="2" y="29" width="28" height="1"/>
  <rect x="3" y="30" width="26" height="1"/>
  <rect x="5" y="31" width="22" height="1"/>
  </svg>
);

CashApp.displayName = "CashApp";
