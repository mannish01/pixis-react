import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Dailymotion = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="16" height="1"/>
  <rect x="2" y="1" width="19" height="1"/>
  <rect x="2" y="2" width="3" height="1"/>
  <rect x="19" y="2" width="4" height="1"/>
  <rect x="2" y="3" width="1" height="1"/>
  <rect x="4" y="3" width="3" height="1"/>
  <rect x="21" y="3" width="3" height="1"/>
  <rect x="2" y="4" width="1" height="1"/>
  <rect x="5" y="4" width="3" height="1"/>
  <rect x="23" y="4" width="2" height="1"/>
  <rect x="2" y="5" width="1" height="1"/>
  <rect x="6" y="5" width="10" height="1"/>
  <rect x="24" y="5" width="2" height="1"/>
  <rect x="2" y="6" width="2" height="1"/>
  <rect x="7" y="6" width="12" height="1"/>
  <rect x="25" y="6" width="2" height="1"/>
  <rect x="3" y="7" width="2" height="1"/>
  <rect x="7" y="7" width="2" height="1"/>
  <rect x="17" y="7" width="4" height="1"/>
  <rect x="26" y="7" width="2" height="1"/>
  <rect x="4" y="8" width="2" height="1"/>
  <rect x="7" y="8" width="2" height="1"/>
  <rect x="19" y="8" width="3" height="1"/>
  <rect x="27" y="8" width="1" height="1"/>
  <rect x="5" y="9" width="4" height="1"/>
  <rect x="20" y="9" width="3" height="1"/>
  <rect x="27" y="9" width="2" height="1"/>
  <rect x="6" y="10" width="3" height="1"/>
  <rect x="21" y="10" width="2" height="1"/>
  <rect x="28" y="10" width="1" height="1"/>
  <rect x="7" y="11" width="10" height="1"/>
  <rect x="22" y="11" width="2" height="1"/>
  <rect x="28" y="11" width="2" height="1"/>
  <rect x="16" y="12" width="2" height="1"/>
  <rect x="23" y="12" width="1" height="1"/>
  <rect x="28" y="12" width="2" height="1"/>
  <rect x="17" y="13" width="2" height="1"/>
  <rect x="23" y="13" width="2" height="1"/>
  <rect x="29" y="13" width="1" height="1"/>
  <rect x="18" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="2" height="1"/>
  <rect x="29" y="14" width="1" height="1"/>
  <rect x="18" y="15" width="2" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="29" y="15" width="1" height="1"/>
  <rect x="18" y="16" width="2" height="1"/>
  <rect x="23" y="16" width="2" height="1"/>
  <rect x="29" y="16" width="1" height="1"/>
  <rect x="18" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="2" height="1"/>
  <rect x="29" y="17" width="1" height="1"/>
  <rect x="17" y="18" width="2" height="1"/>
  <rect x="23" y="18" width="2" height="1"/>
  <rect x="29" y="18" width="1" height="1"/>
  <rect x="16" y="19" width="2" height="1"/>
  <rect x="23" y="19" width="1" height="1"/>
  <rect x="28" y="19" width="2" height="1"/>
  <rect x="4" y="20" width="13" height="1"/>
  <rect x="22" y="20" width="2" height="1"/>
  <rect x="28" y="20" width="2" height="1"/>
  <rect x="4" y="21" width="4" height="1"/>
  <rect x="21" y="21" width="2" height="1"/>
  <rect x="28" y="21" width="1" height="1"/>
  <rect x="4" y="22" width="4" height="1"/>
  <rect x="20" y="22" width="3" height="1"/>
  <rect x="27" y="22" width="2" height="1"/>
  <rect x="4" y="23" width="2" height="1"/>
  <rect x="7" y="23" width="2" height="1"/>
  <rect x="19" y="23" width="3" height="1"/>
  <rect x="27" y="23" width="1" height="1"/>
  <rect x="4" y="24" width="2" height="1"/>
  <rect x="8" y="24" width="2" height="1"/>
  <rect x="17" y="24" width="4" height="1"/>
  <rect x="26" y="24" width="2" height="1"/>
  <rect x="4" y="25" width="2" height="1"/>
  <rect x="9" y="25" width="10" height="1"/>
  <rect x="25" y="25" width="2" height="1"/>
  <rect x="5" y="26" width="2" height="1"/>
  <rect x="10" y="26" width="6" height="1"/>
  <rect x="24" y="26" width="2" height="1"/>
  <rect x="6" y="27" width="2" height="1"/>
  <rect x="10" y="27" width="2" height="1"/>
  <rect x="23" y="27" width="2" height="1"/>
  <rect x="7" y="28" width="2" height="1"/>
  <rect x="10" y="28" width="2" height="1"/>
  <rect x="21" y="28" width="3" height="1"/>
  <rect x="8" y="29" width="4" height="1"/>
  <rect x="19" y="29" width="4" height="1"/>
  <rect x="9" y="30" width="12" height="1"/>
  <rect x="10" y="31" width="8" height="1"/>
  </svg>
);

Dailymotion.displayName = "Dailymotion";
