import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleCalendar = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="0" width="23" height="1"/>
  <rect x="25" y="0" width="6" height="1"/>
  <rect x="0" y="1" width="24" height="1"/>
  <rect x="25" y="1" width="7" height="1"/>
  <rect x="0" y="2" width="24" height="1"/>
  <rect x="25" y="2" width="7" height="1"/>
  <rect x="0" y="3" width="24" height="1"/>
  <rect x="25" y="3" width="7" height="1"/>
  <rect x="0" y="4" width="24" height="1"/>
  <rect x="25" y="4" width="7" height="1"/>
  <rect x="0" y="5" width="24" height="1"/>
  <rect x="25" y="5" width="7" height="1"/>
  <rect x="0" y="6" width="24" height="1"/>
  <rect x="25" y="6" width="7" height="1"/>
  <rect x="0" y="7" width="24" height="1"/>
  <rect x="0" y="8" width="8" height="1"/>
  <rect x="24" y="8" width="8" height="1"/>
  <rect x="0" y="9" width="8" height="1"/>
  <rect x="24" y="9" width="8" height="1"/>
  <rect x="0" y="10" width="8" height="1"/>
  <rect x="24" y="10" width="8" height="1"/>
  <rect x="0" y="11" width="8" height="1"/>
  <rect x="11" y="11" width="4" height="1"/>
  <rect x="20" y="11" width="1" height="1"/>
  <rect x="24" y="11" width="8" height="1"/>
  <rect x="0" y="12" width="8" height="1"/>
  <rect x="10" y="12" width="6" height="1"/>
  <rect x="19" y="12" width="3" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="0" y="13" width="8" height="1"/>
  <rect x="14" y="13" width="2" height="1"/>
  <rect x="18" y="13" width="4" height="1"/>
  <rect x="24" y="13" width="8" height="1"/>
  <rect x="0" y="14" width="8" height="1"/>
  <rect x="14" y="14" width="2" height="1"/>
  <rect x="20" y="14" width="2" height="1"/>
  <rect x="24" y="14" width="8" height="1"/>
  <rect x="0" y="15" width="8" height="1"/>
  <rect x="12" y="15" width="3" height="1"/>
  <rect x="20" y="15" width="2" height="1"/>
  <rect x="24" y="15" width="8" height="1"/>
  <rect x="0" y="16" width="8" height="1"/>
  <rect x="12" y="16" width="4" height="1"/>
  <rect x="20" y="16" width="2" height="1"/>
  <rect x="24" y="16" width="8" height="1"/>
  <rect x="0" y="17" width="8" height="1"/>
  <rect x="15" y="17" width="1" height="1"/>
  <rect x="20" y="17" width="2" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="0" y="18" width="8" height="1"/>
  <rect x="10" y="18" width="1" height="1"/>
  <rect x="15" y="18" width="1" height="1"/>
  <rect x="20" y="18" width="2" height="1"/>
  <rect x="24" y="18" width="8" height="1"/>
  <rect x="0" y="19" width="8" height="1"/>
  <rect x="10" y="19" width="2" height="1"/>
  <rect x="14" y="19" width="2" height="1"/>
  <rect x="20" y="19" width="2" height="1"/>
  <rect x="24" y="19" width="8" height="1"/>
  <rect x="0" y="20" width="8" height="1"/>
  <rect x="11" y="20" width="4" height="1"/>
  <rect x="20" y="20" width="2" height="1"/>
  <rect x="24" y="20" width="8" height="1"/>
  <rect x="0" y="21" width="8" height="1"/>
  <rect x="24" y="21" width="8" height="1"/>
  <rect x="0" y="22" width="8" height="1"/>
  <rect x="24" y="22" width="8" height="1"/>
  <rect x="0" y="23" width="8" height="1"/>
  <rect x="24" y="23" width="8" height="1"/>
  <rect x="8" y="24" width="16" height="1"/>
  <rect x="0" y="25" width="7" height="1"/>
  <rect x="8" y="25" width="16" height="1"/>
  <rect x="25" y="25" width="6" height="1"/>
  <rect x="0" y="26" width="7" height="1"/>
  <rect x="8" y="26" width="16" height="1"/>
  <rect x="25" y="26" width="5" height="1"/>
  <rect x="0" y="27" width="7" height="1"/>
  <rect x="8" y="27" width="16" height="1"/>
  <rect x="25" y="27" width="4" height="1"/>
  <rect x="0" y="28" width="7" height="1"/>
  <rect x="8" y="28" width="16" height="1"/>
  <rect x="25" y="28" width="3" height="1"/>
  <rect x="0" y="29" width="7" height="1"/>
  <rect x="8" y="29" width="16" height="1"/>
  <rect x="25" y="29" width="2" height="1"/>
  <rect x="0" y="30" width="7" height="1"/>
  <rect x="8" y="30" width="16" height="1"/>
  <rect x="25" y="30" width="1" height="1"/>
  <rect x="1" y="31" width="6" height="1"/>
  <rect x="8" y="31" width="16" height="1"/>
  </svg>
);

GoogleCalendar.displayName = "GoogleCalendar";
