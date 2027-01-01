import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Mocha = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="2" height="1"/>
  <rect x="13" y="1" width="6" height="1"/>
  <rect x="11" y="2" width="4" height="1"/>
  <rect x="17" y="2" width="4" height="1"/>
  <rect x="9" y="3" width="4" height="1"/>
  <rect x="14" y="3" width="4" height="1"/>
  <rect x="19" y="3" width="4" height="1"/>
  <rect x="8" y="4" width="4" height="1"/>
  <rect x="13" y="4" width="6" height="1"/>
  <rect x="20" y="4" width="4" height="1"/>
  <rect x="6" y="5" width="4" height="1"/>
  <rect x="11" y="5" width="10" height="1"/>
  <rect x="22" y="5" width="4" height="1"/>
  <rect x="4" y="6" width="4" height="1"/>
  <rect x="9" y="6" width="14" height="1"/>
  <rect x="24" y="6" width="4" height="1"/>
  <rect x="3" y="7" width="3" height="1"/>
  <rect x="7" y="7" width="18" height="1"/>
  <rect x="26" y="7" width="3" height="1"/>
  <rect x="2" y="8" width="3" height="1"/>
  <rect x="6" y="8" width="20" height="1"/>
  <rect x="27" y="8" width="3" height="1"/>
  <rect x="2" y="9" width="28" height="1"/>
  <rect x="2" y="10" width="12" height="1"/>
  <rect x="15" y="10" width="15" height="1"/>
  <rect x="2" y="11" width="12" height="1"/>
  <rect x="15" y="11" width="15" height="1"/>
  <rect x="2" y="12" width="12" height="1"/>
  <rect x="17" y="12" width="13" height="1"/>
  <rect x="2" y="13" width="28" height="1"/>
  <rect x="2" y="14" width="6" height="1"/>
  <rect x="9" y="14" width="2" height="1"/>
  <rect x="13" y="14" width="3" height="1"/>
  <rect x="18" y="14" width="1" height="1"/>
  <rect x="20" y="14" width="10" height="1"/>
  <rect x="2" y="15" width="3" height="1"/>
  <rect x="9" y="15" width="1" height="1"/>
  <rect x="11" y="15" width="2" height="1"/>
  <rect x="14" y="15" width="1" height="1"/>
  <rect x="16" y="15" width="3" height="1"/>
  <rect x="20" y="15" width="1" height="1"/>
  <rect x="22" y="15" width="2" height="1"/>
  <rect x="26" y="15" width="4" height="1"/>
  <rect x="2" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="2" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="11" y="16" width="2" height="1"/>
  <rect x="14" y="16" width="1" height="1"/>
  <rect x="16" y="16" width="3" height="1"/>
  <rect x="20" y="16" width="1" height="1"/>
  <rect x="22" y="16" width="2" height="1"/>
  <rect x="26" y="16" width="4" height="1"/>
  <rect x="2" y="17" width="9" height="1"/>
  <rect x="13" y="17" width="3" height="1"/>
  <rect x="17" y="17" width="13" height="1"/>
  <rect x="2" y="18" width="28" height="1"/>
  <rect x="2" y="19" width="28" height="1"/>
  <rect x="2" y="20" width="28" height="1"/>
  <rect x="2" y="21" width="28" height="1"/>
  <rect x="2" y="22" width="28" height="1"/>
  <rect x="2" y="23" width="3" height="1"/>
  <rect x="6" y="23" width="20" height="1"/>
  <rect x="27" y="23" width="3" height="1"/>
  <rect x="3" y="24" width="26" height="1"/>
  <rect x="4" y="25" width="4" height="1"/>
  <rect x="9" y="25" width="14" height="1"/>
  <rect x="24" y="25" width="4" height="1"/>
  <rect x="6" y="26" width="4" height="1"/>
  <rect x="11" y="26" width="10" height="1"/>
  <rect x="22" y="26" width="4" height="1"/>
  <rect x="8" y="27" width="11" height="1"/>
  <rect x="20" y="27" width="4" height="1"/>
  <rect x="9" y="28" width="4" height="1"/>
  <rect x="14" y="28" width="9" height="1"/>
  <rect x="11" y="29" width="4" height="1"/>
  <rect x="17" y="29" width="4" height="1"/>
  <rect x="13" y="30" width="6" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

Mocha.displayName = "Mocha";
