import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SnowflakeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="0" width="1" height="1" fill="#29B6E9"/>
  <rect x="18" y="0" width="4" height="1" fill="#29B5E8"/>
  <rect x="10" y="1" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="1" width="5" height="1" fill="#29B5E8"/>
  <rect x="10" y="2" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="2" width="5" height="1" fill="#29B5E8"/>
  <rect x="5" y="3" width="1" height="1" fill="#29B5E8"/>
  <rect x="10" y="3" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="3" width="5" height="1" fill="#29B5E8"/>
  <rect x="26" y="3" width="1" height="1" fill="#29B5E8"/>
  <rect x="3" y="4" width="5" height="1" fill="#29B5E8"/>
  <rect x="10" y="4" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="4" width="5" height="1" fill="#29B5E8"/>
  <rect x="24" y="4" width="5" height="1" fill="#29B5E8"/>
  <rect x="3" y="5" width="12" height="1" fill="#29B5E8"/>
  <rect x="17" y="5" width="12" height="1" fill="#29B5E8"/>
  <rect x="3" y="6" width="12" height="1" fill="#29B5E8"/>
  <rect x="17" y="6" width="12" height="1" fill="#29B5E8"/>
  <rect x="3" y="7" width="12" height="1" fill="#29B5E8"/>
  <rect x="17" y="7" width="12" height="1" fill="#29B5E8"/>
  <rect x="5" y="8" width="10" height="1" fill="#29B5E8"/>
  <rect x="17" y="8" width="10" height="1" fill="#29B5E8"/>
  <rect x="7" y="9" width="8" height="1" fill="#29B5E8"/>
  <rect x="17" y="9" width="8" height="1" fill="#29B5E8"/>
  <rect x="0" y="10" width="4" height="1" fill="#29B5E8"/>
  <rect x="8" y="10" width="7" height="1" fill="#29B5E8"/>
  <rect x="17" y="10" width="7" height="1" fill="#29B5E8"/>
  <rect x="28" y="10" width="4" height="1" fill="#29B5E8"/>
  <rect x="0" y="11" width="6" height="1" fill="#29B5E8"/>
  <rect x="10" y="11" width="4" height="1" fill="#29B5E8"/>
  <rect x="18" y="11" width="4" height="1" fill="#29B5E8"/>
  <rect x="26" y="11" width="6" height="1" fill="#29B5E8"/>
  <rect x="0" y="12" width="8" height="1" fill="#29B5E8"/>
  <rect x="14" y="12" width="4" height="1" fill="#29B5E8"/>
  <rect x="24" y="12" width="8" height="1" fill="#29B5E8"/>
  <rect x="0" y="13" width="10" height="1" fill="#29B5E8"/>
  <rect x="13" y="13" width="6" height="1" fill="#29B5E8"/>
  <rect x="22" y="13" width="10" height="1" fill="#29B5E8"/>
  <rect x="1" y="14" width="10" height="1" fill="#29B5E8"/>
  <rect x="12" y="14" width="8" height="1" fill="#29B5E8"/>
  <rect x="21" y="14" width="10" height="1" fill="#29B5E8"/>
  <rect x="3" y="15" width="8" height="1" fill="#29B5E8"/>
  <rect x="12" y="15" width="8" height="1" fill="#29B5E8"/>
  <rect x="21" y="15" width="8" height="1" fill="#29B5E8"/>
  <rect x="3" y="16" width="8" height="1" fill="#29B5E8"/>
  <rect x="12" y="16" width="8" height="1" fill="#29B5E8"/>
  <rect x="21" y="16" width="8" height="1" fill="#29B5E8"/>
  <rect x="1" y="17" width="10" height="1" fill="#29B5E8"/>
  <rect x="12" y="17" width="8" height="1" fill="#29B5E8"/>
  <rect x="21" y="17" width="10" height="1" fill="#29B5E8"/>
  <rect x="0" y="18" width="10" height="1" fill="#29B5E8"/>
  <rect x="13" y="18" width="6" height="1" fill="#29B5E8"/>
  <rect x="22" y="18" width="10" height="1" fill="#29B5E8"/>
  <rect x="0" y="19" width="8" height="1" fill="#29B5E8"/>
  <rect x="14" y="19" width="4" height="1" fill="#29B5E8"/>
  <rect x="24" y="19" width="8" height="1" fill="#29B5E8"/>
  <rect x="0" y="20" width="6" height="1" fill="#29B5E8"/>
  <rect x="10" y="20" width="4" height="1" fill="#29B5E8"/>
  <rect x="18" y="20" width="4" height="1" fill="#29B5E8"/>
  <rect x="26" y="20" width="6" height="1" fill="#29B5E8"/>
  <rect x="0" y="21" width="4" height="1" fill="#29B5E8"/>
  <rect x="8" y="21" width="7" height="1" fill="#29B5E8"/>
  <rect x="17" y="21" width="7" height="1" fill="#29B5E8"/>
  <rect x="28" y="21" width="4" height="1" fill="#29B5E8"/>
  <rect x="7" y="22" width="8" height="1" fill="#29B5E8"/>
  <rect x="17" y="22" width="8" height="1" fill="#29B5E8"/>
  <rect x="5" y="23" width="10" height="1" fill="#29B5E8"/>
  <rect x="17" y="23" width="10" height="1" fill="#29B5E8"/>
  <rect x="3" y="24" width="12" height="1" fill="#29B5E8"/>
  <rect x="17" y="24" width="12" height="1" fill="#29B5E8"/>
  <rect x="3" y="25" width="12" height="1" fill="#29B5E8"/>
  <rect x="17" y="25" width="12" height="1" fill="#29B5E8"/>
  <rect x="3" y="26" width="12" height="1" fill="#29B5E8"/>
  <rect x="17" y="26" width="12" height="1" fill="#29B5E8"/>
  <rect x="3" y="27" width="5" height="1" fill="#29B5E8"/>
  <rect x="10" y="27" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="27" width="5" height="1" fill="#29B5E8"/>
  <rect x="24" y="27" width="5" height="1" fill="#29B5E8"/>
  <rect x="5" y="28" width="1" height="1" fill="#29B5E8"/>
  <rect x="10" y="28" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="28" width="5" height="1" fill="#29B5E8"/>
  <rect x="26" y="28" width="1" height="1" fill="#29B5E8"/>
  <rect x="10" y="29" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="29" width="5" height="1" fill="#29B5E8"/>
  <rect x="10" y="30" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="30" width="5" height="1" fill="#29B5E8"/>
  <rect x="10" y="31" width="5" height="1" fill="#29B5E8"/>
  <rect x="17" y="31" width="5" height="1" fill="#29B5E8"/>
  </svg>
);

SnowflakeColor.displayName = "SnowflakeColor";
