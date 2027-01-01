import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Snowflake = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="3" height="1"/>
  <rect x="18" y="0" width="3" height="1"/>
  <rect x="10" y="1" width="4" height="1"/>
  <rect x="18" y="1" width="4" height="1"/>
  <rect x="10" y="2" width="4" height="1"/>
  <rect x="18" y="2" width="4" height="1"/>
  <rect x="10" y="3" width="4" height="1"/>
  <rect x="18" y="3" width="4" height="1"/>
  <rect x="4" y="4" width="3" height="1"/>
  <rect x="10" y="4" width="4" height="1"/>
  <rect x="18" y="4" width="4" height="1"/>
  <rect x="25" y="4" width="3" height="1"/>
  <rect x="4" y="5" width="5" height="1"/>
  <rect x="10" y="5" width="4" height="1"/>
  <rect x="18" y="5" width="4" height="1"/>
  <rect x="23" y="5" width="5" height="1"/>
  <rect x="4" y="6" width="10" height="1"/>
  <rect x="18" y="6" width="10" height="1"/>
  <rect x="4" y="7" width="10" height="1"/>
  <rect x="18" y="7" width="10" height="1"/>
  <rect x="6" y="8" width="8" height="1"/>
  <rect x="18" y="8" width="8" height="1"/>
  <rect x="8" y="9" width="6" height="1"/>
  <rect x="18" y="9" width="6" height="1"/>
  <rect x="1" y="10" width="2" height="1"/>
  <rect x="10" y="10" width="4" height="1"/>
  <rect x="18" y="10" width="4" height="1"/>
  <rect x="29" y="10" width="2" height="1"/>
  <rect x="0" y="11" width="5" height="1"/>
  <rect x="11" y="11" width="2" height="1"/>
  <rect x="19" y="11" width="2" height="1"/>
  <rect x="27" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="7" height="1"/>
  <rect x="15" y="12" width="2" height="1"/>
  <rect x="25" y="12" width="7" height="1"/>
  <rect x="1" y="13" width="7" height="1"/>
  <rect x="14" y="13" width="4" height="1"/>
  <rect x="24" y="13" width="7" height="1"/>
  <rect x="2" y="14" width="8" height="1"/>
  <rect x="13" y="14" width="6" height="1"/>
  <rect x="22" y="14" width="8" height="1"/>
  <rect x="4" y="15" width="7" height="1"/>
  <rect x="12" y="15" width="3" height="1"/>
  <rect x="17" y="15" width="3" height="1"/>
  <rect x="21" y="15" width="7" height="1"/>
  <rect x="4" y="16" width="7" height="1"/>
  <rect x="12" y="16" width="3" height="1"/>
  <rect x="17" y="16" width="3" height="1"/>
  <rect x="21" y="16" width="7" height="1"/>
  <rect x="2" y="17" width="8" height="1"/>
  <rect x="13" y="17" width="6" height="1"/>
  <rect x="22" y="17" width="8" height="1"/>
  <rect x="1" y="18" width="7" height="1"/>
  <rect x="14" y="18" width="4" height="1"/>
  <rect x="24" y="18" width="7" height="1"/>
  <rect x="0" y="19" width="7" height="1"/>
  <rect x="15" y="19" width="2" height="1"/>
  <rect x="25" y="19" width="7" height="1"/>
  <rect x="0" y="20" width="5" height="1"/>
  <rect x="11" y="20" width="2" height="1"/>
  <rect x="19" y="20" width="2" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="1" y="21" width="2" height="1"/>
  <rect x="10" y="21" width="4" height="1"/>
  <rect x="18" y="21" width="4" height="1"/>
  <rect x="29" y="21" width="2" height="1"/>
  <rect x="8" y="22" width="6" height="1"/>
  <rect x="18" y="22" width="6" height="1"/>
  <rect x="6" y="23" width="8" height="1"/>
  <rect x="18" y="23" width="8" height="1"/>
  <rect x="4" y="24" width="10" height="1"/>
  <rect x="18" y="24" width="10" height="1"/>
  <rect x="4" y="25" width="10" height="1"/>
  <rect x="18" y="25" width="10" height="1"/>
  <rect x="4" y="26" width="5" height="1"/>
  <rect x="10" y="26" width="4" height="1"/>
  <rect x="18" y="26" width="4" height="1"/>
  <rect x="23" y="26" width="5" height="1"/>
  <rect x="4" y="27" width="3" height="1"/>
  <rect x="10" y="27" width="4" height="1"/>
  <rect x="18" y="27" width="4" height="1"/>
  <rect x="25" y="27" width="3" height="1"/>
  <rect x="10" y="28" width="4" height="1"/>
  <rect x="18" y="28" width="4" height="1"/>
  <rect x="10" y="29" width="4" height="1"/>
  <rect x="18" y="29" width="4" height="1"/>
  <rect x="10" y="30" width="4" height="1"/>
  <rect x="18" y="30" width="4" height="1"/>
  <rect x="11" y="31" width="3" height="1"/>
  <rect x="18" y="31" width="3" height="1"/>
  </svg>
);

Snowflake.displayName = "Snowflake";
