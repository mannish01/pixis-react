import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Influxdb = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="1" height="1"/>
  <rect x="14" y="0" width="1" height="1"/>
  <rect x="10" y="1" width="3" height="1"/>
  <rect x="15" y="1" width="3" height="1"/>
  <rect x="8" y="2" width="6" height="1"/>
  <rect x="16" y="2" width="6" height="1"/>
  <rect x="7" y="3" width="8" height="1"/>
  <rect x="17" y="3" width="8" height="1"/>
  <rect x="6" y="4" width="10" height="1"/>
  <rect x="18" y="4" width="7" height="1"/>
  <rect x="5" y="5" width="12" height="1"/>
  <rect x="19" y="5" width="2" height="1"/>
  <rect x="25" y="5" width="3" height="1"/>
  <rect x="4" y="6" width="13" height="1"/>
  <rect x="21" y="6" width="8" height="1"/>
  <rect x="3" y="7" width="14" height="1"/>
  <rect x="19" y="7" width="10" height="1"/>
  <rect x="2" y="8" width="14" height="1"/>
  <rect x="17" y="8" width="2" height="1"/>
  <rect x="20" y="8" width="9" height="1"/>
  <rect x="1" y="9" width="14" height="1"/>
  <rect x="16" y="9" width="3" height="1"/>
  <rect x="20" y="9" width="9" height="1"/>
  <rect x="0" y="10" width="14" height="1"/>
  <rect x="15" y="10" width="4" height="1"/>
  <rect x="20" y="10" width="10" height="1"/>
  <rect x="1" y="11" width="11" height="1"/>
  <rect x="14" y="11" width="5" height="1"/>
  <rect x="20" y="11" width="10" height="1"/>
  <rect x="2" y="12" width="9" height="1"/>
  <rect x="13" y="12" width="6" height="1"/>
  <rect x="21" y="12" width="9" height="1"/>
  <rect x="0" y="13" width="1" height="1"/>
  <rect x="3" y="13" width="7" height="1"/>
  <rect x="12" y="13" width="8" height="1"/>
  <rect x="21" y="13" width="9" height="1"/>
  <rect x="1" y="14" width="1" height="1"/>
  <rect x="4" y="14" width="5" height="1"/>
  <rect x="11" y="14" width="9" height="1"/>
  <rect x="21" y="14" width="10" height="1"/>
  <rect x="1" y="15" width="2" height="1"/>
  <rect x="5" y="15" width="3" height="1"/>
  <rect x="10" y="15" width="10" height="1"/>
  <rect x="21" y="15" width="10" height="1"/>
  <rect x="1" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="1" height="1"/>
  <rect x="9" y="16" width="11" height="1"/>
  <rect x="21" y="16" width="10" height="1"/>
  <rect x="1" y="17" width="4" height="1"/>
  <rect x="8" y="17" width="13" height="1"/>
  <rect x="22" y="17" width="9" height="1"/>
  <rect x="2" y="18" width="3" height="1"/>
  <rect x="10" y="18" width="11" height="1"/>
  <rect x="22" y="18" width="10" height="1"/>
  <rect x="2" y="19" width="3" height="1"/>
  <rect x="6" y="19" width="3" height="1"/>
  <rect x="13" y="19" width="8" height="1"/>
  <rect x="22" y="19" width="10" height="1"/>
  <rect x="2" y="20" width="3" height="1"/>
  <rect x="6" y="20" width="7" height="1"/>
  <rect x="16" y="20" width="5" height="1"/>
  <rect x="22" y="20" width="9" height="1"/>
  <rect x="2" y="21" width="3" height="1"/>
  <rect x="6" y="21" width="10" height="1"/>
  <rect x="20" y="21" width="1" height="1"/>
  <rect x="23" y="21" width="3" height="1"/>
  <rect x="2" y="22" width="2" height="1"/>
  <rect x="5" y="22" width="14" height="1"/>
  <rect x="27" y="22" width="3" height="1"/>
  <rect x="3" y="23" width="1" height="1"/>
  <rect x="5" y="23" width="16" height="1"/>
  <rect x="23" y="23" width="6" height="1"/>
  <rect x="3" y="24" width="1" height="1"/>
  <rect x="5" y="24" width="16" height="1"/>
  <rect x="22" y="24" width="6" height="1"/>
  <rect x="4" y="25" width="17" height="1"/>
  <rect x="22" y="25" width="5" height="1"/>
  <rect x="4" y="26" width="17" height="1"/>
  <rect x="22" y="26" width="3" height="1"/>
  <rect x="4" y="27" width="16" height="1"/>
  <rect x="22" y="27" width="2" height="1"/>
  <rect x="7" y="28" width="13" height="1"/>
  <rect x="21" y="28" width="2" height="1"/>
  <rect x="10" y="29" width="10" height="1"/>
  <rect x="21" y="29" width="1" height="1"/>
  <rect x="13" y="30" width="7" height="1"/>
  <rect x="17" y="31" width="2" height="1"/>
  </svg>
);

Influxdb.displayName = "Influxdb";
