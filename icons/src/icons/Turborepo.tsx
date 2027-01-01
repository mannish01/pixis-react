import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Turborepo = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="0" width="5" height="1"/>
  <rect x="15" y="0" width="2" height="1"/>
  <rect x="6" y="1" width="8" height="1"/>
  <rect x="15" y="1" width="5" height="1"/>
  <rect x="4" y="2" width="6" height="1"/>
  <rect x="16" y="2" width="6" height="1"/>
  <rect x="4" y="3" width="3" height="1"/>
  <rect x="19" y="3" width="4" height="1"/>
  <rect x="21" y="4" width="3" height="1"/>
  <rect x="22" y="5" width="2" height="1"/>
  <rect x="25" y="6" width="1" height="1"/>
  <rect x="10" y="7" width="6" height="1"/>
  <rect x="24" y="7" width="2" height="1"/>
  <rect x="8" y="8" width="10" height="1"/>
  <rect x="25" y="8" width="2" height="1"/>
  <rect x="7" y="9" width="12" height="1"/>
  <rect x="25" y="9" width="3" height="1"/>
  <rect x="6" y="10" width="14" height="1"/>
  <rect x="26" y="10" width="2" height="1"/>
  <rect x="5" y="11" width="7" height="1"/>
  <rect x="14" y="11" width="7" height="1"/>
  <rect x="26" y="11" width="2" height="1"/>
  <rect x="4" y="12" width="6" height="1"/>
  <rect x="16" y="12" width="6" height="1"/>
  <rect x="26" y="12" width="2" height="1"/>
  <rect x="4" y="13" width="5" height="1"/>
  <rect x="17" y="13" width="5" height="1"/>
  <rect x="27" y="13" width="2" height="1"/>
  <rect x="4" y="14" width="4" height="1"/>
  <rect x="17" y="14" width="5" height="1"/>
  <rect x="27" y="14" width="2" height="1"/>
  <rect x="4" y="15" width="4" height="1"/>
  <rect x="18" y="15" width="4" height="1"/>
  <rect x="4" y="16" width="4" height="1"/>
  <rect x="18" y="16" width="4" height="1"/>
  <rect x="4" y="17" width="4" height="1"/>
  <rect x="17" y="17" width="5" height="1"/>
  <rect x="27" y="17" width="2" height="1"/>
  <rect x="4" y="18" width="5" height="1"/>
  <rect x="17" y="18" width="5" height="1"/>
  <rect x="27" y="18" width="2" height="1"/>
  <rect x="4" y="19" width="6" height="1"/>
  <rect x="16" y="19" width="6" height="1"/>
  <rect x="26" y="19" width="2" height="1"/>
  <rect x="5" y="20" width="6" height="1"/>
  <rect x="14" y="20" width="7" height="1"/>
  <rect x="26" y="20" width="2" height="1"/>
  <rect x="5" y="21" width="15" height="1"/>
  <rect x="26" y="21" width="2" height="1"/>
  <rect x="6" y="22" width="14" height="1"/>
  <rect x="25" y="22" width="3" height="1"/>
  <rect x="8" y="23" width="10" height="1"/>
  <rect x="25" y="23" width="2" height="1"/>
  <rect x="10" y="24" width="6" height="1"/>
  <rect x="24" y="24" width="2" height="1"/>
  <rect x="25" y="25" width="1" height="1"/>
  <rect x="22" y="26" width="2" height="1"/>
  <rect x="21" y="27" width="3" height="1"/>
  <rect x="4" y="28" width="3" height="1"/>
  <rect x="19" y="28" width="4" height="1"/>
  <rect x="4" y="29" width="6" height="1"/>
  <rect x="16" y="29" width="5" height="1"/>
  <rect x="6" y="30" width="8" height="1"/>
  <rect x="15" y="30" width="5" height="1"/>
  <rect x="9" y="31" width="5" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

Turborepo.displayName = "Turborepo";
