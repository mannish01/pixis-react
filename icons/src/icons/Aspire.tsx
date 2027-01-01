import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Aspire = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="2" width="4" height="1"/>
  <rect x="13" y="3" width="2" height="1"/>
  <rect x="17" y="3" width="2" height="1"/>
  <rect x="12" y="4" width="2" height="1"/>
  <rect x="15" y="4" width="2" height="1"/>
  <rect x="18" y="4" width="2" height="1"/>
  <rect x="12" y="5" width="1" height="1"/>
  <rect x="15" y="5" width="2" height="1"/>
  <rect x="19" y="5" width="1" height="1"/>
  <rect x="11" y="6" width="2" height="1"/>
  <rect x="14" y="6" width="4" height="1"/>
  <rect x="19" y="6" width="2" height="1"/>
  <rect x="11" y="7" width="1" height="1"/>
  <rect x="14" y="7" width="4" height="1"/>
  <rect x="20" y="7" width="1" height="1"/>
  <rect x="10" y="8" width="2" height="1"/>
  <rect x="13" y="8" width="6" height="1"/>
  <rect x="20" y="8" width="2" height="1"/>
  <rect x="9" y="9" width="2" height="1"/>
  <rect x="12" y="9" width="8" height="1"/>
  <rect x="21" y="9" width="2" height="1"/>
  <rect x="9" y="10" width="2" height="1"/>
  <rect x="12" y="10" width="8" height="1"/>
  <rect x="21" y="10" width="2" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  <rect x="14" y="11" width="7" height="1"/>
  <rect x="22" y="11" width="2" height="1"/>
  <rect x="8" y="12" width="1" height="1"/>
  <rect x="11" y="12" width="2" height="1"/>
  <rect x="14" y="12" width="7" height="1"/>
  <rect x="23" y="12" width="1" height="1"/>
  <rect x="7" y="13" width="2" height="1"/>
  <rect x="10" y="13" width="4" height="1"/>
  <rect x="15" y="13" width="7" height="1"/>
  <rect x="23" y="13" width="2" height="1"/>
  <rect x="7" y="14" width="1" height="1"/>
  <rect x="9" y="14" width="5" height="1"/>
  <rect x="15" y="14" width="8" height="1"/>
  <rect x="24" y="14" width="1" height="1"/>
  <rect x="6" y="15" width="2" height="1"/>
  <rect x="9" y="15" width="6" height="1"/>
  <rect x="16" y="15" width="7" height="1"/>
  <rect x="24" y="15" width="2" height="1"/>
  <rect x="5" y="16" width="2" height="1"/>
  <rect x="8" y="16" width="7" height="1"/>
  <rect x="17" y="16" width="7" height="1"/>
  <rect x="25" y="16" width="2" height="1"/>
  <rect x="5" y="17" width="2" height="1"/>
  <rect x="8" y="17" width="8" height="1"/>
  <rect x="17" y="17" width="7" height="1"/>
  <rect x="25" y="17" width="2" height="1"/>
  <rect x="4" y="18" width="2" height="1"/>
  <rect x="26" y="18" width="2" height="1"/>
  <rect x="4" y="19" width="1" height="1"/>
  <rect x="7" y="19" width="2" height="1"/>
  <rect x="10" y="19" width="7" height="1"/>
  <rect x="18" y="19" width="7" height="1"/>
  <rect x="27" y="19" width="1" height="1"/>
  <rect x="3" y="20" width="2" height="1"/>
  <rect x="6" y="20" width="3" height="1"/>
  <rect x="10" y="20" width="8" height="1"/>
  <rect x="19" y="20" width="7" height="1"/>
  <rect x="27" y="20" width="2" height="1"/>
  <rect x="3" y="21" width="1" height="1"/>
  <rect x="5" y="21" width="5" height="1"/>
  <rect x="11" y="21" width="7" height="1"/>
  <rect x="19" y="21" width="8" height="1"/>
  <rect x="28" y="21" width="1" height="1"/>
  <rect x="2" y="22" width="2" height="1"/>
  <rect x="5" y="22" width="5" height="1"/>
  <rect x="12" y="22" width="7" height="1"/>
  <rect x="20" y="22" width="7" height="1"/>
  <rect x="28" y="22" width="2" height="1"/>
  <rect x="1" y="23" width="2" height="1"/>
  <rect x="4" y="23" width="7" height="1"/>
  <rect x="12" y="23" width="7" height="1"/>
  <rect x="21" y="23" width="7" height="1"/>
  <rect x="29" y="23" width="2" height="1"/>
  <rect x="1" y="24" width="2" height="1"/>
  <rect x="4" y="24" width="8" height="1"/>
  <rect x="13" y="24" width="7" height="1"/>
  <rect x="21" y="24" width="7" height="1"/>
  <rect x="29" y="24" width="2" height="1"/>
  <rect x="0" y="25" width="2" height="1"/>
  <rect x="3" y="25" width="9" height="1"/>
  <rect x="13" y="25" width="8" height="1"/>
  <rect x="22" y="25" width="7" height="1"/>
  <rect x="30" y="25" width="2" height="1"/>
  <rect x="0" y="26" width="2" height="1"/>
  <rect x="3" y="26" width="10" height="1"/>
  <rect x="14" y="26" width="7" height="1"/>
  <rect x="22" y="26" width="7" height="1"/>
  <rect x="30" y="26" width="2" height="1"/>
  <rect x="0" y="27" width="2" height="1"/>
  <rect x="3" y="27" width="9" height="1"/>
  <rect x="14" y="27" width="7" height="1"/>
  <rect x="22" y="27" width="7" height="1"/>
  <rect x="30" y="27" width="2" height="1"/>
  <rect x="0" y="28" width="2" height="1"/>
  <rect x="30" y="28" width="2" height="1"/>
  <rect x="1" y="29" width="30" height="1"/>
  </svg>
);

Aspire.displayName = "Aspire";
