import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleSheets = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="0" width="14" height="1"/>
  <rect x="5" y="1" width="14" height="1"/>
  <rect x="20" y="1" width="1" height="1"/>
  <rect x="4" y="2" width="15" height="1"/>
  <rect x="20" y="2" width="2" height="1"/>
  <rect x="4" y="3" width="15" height="1"/>
  <rect x="20" y="3" width="3" height="1"/>
  <rect x="4" y="4" width="15" height="1"/>
  <rect x="20" y="4" width="4" height="1"/>
  <rect x="4" y="5" width="15" height="1"/>
  <rect x="20" y="5" width="5" height="1"/>
  <rect x="4" y="6" width="15" height="1"/>
  <rect x="20" y="6" width="6" height="1"/>
  <rect x="4" y="7" width="15" height="1"/>
  <rect x="20" y="7" width="7" height="1"/>
  <rect x="4" y="8" width="15" height="1"/>
  <rect x="4" y="9" width="24" height="1"/>
  <rect x="4" y="10" width="24" height="1"/>
  <rect x="4" y="11" width="24" height="1"/>
  <rect x="4" y="12" width="5" height="1"/>
  <rect x="23" y="12" width="5" height="1"/>
  <rect x="4" y="13" width="5" height="1"/>
  <rect x="23" y="13" width="5" height="1"/>
  <rect x="4" y="14" width="5" height="1"/>
  <rect x="11" y="14" width="4" height="1"/>
  <rect x="17" y="14" width="4" height="1"/>
  <rect x="23" y="14" width="5" height="1"/>
  <rect x="4" y="15" width="5" height="1"/>
  <rect x="11" y="15" width="4" height="1"/>
  <rect x="17" y="15" width="4" height="1"/>
  <rect x="23" y="15" width="5" height="1"/>
  <rect x="4" y="16" width="5" height="1"/>
  <rect x="11" y="16" width="4" height="1"/>
  <rect x="17" y="16" width="4" height="1"/>
  <rect x="23" y="16" width="5" height="1"/>
  <rect x="4" y="17" width="5" height="1"/>
  <rect x="23" y="17" width="5" height="1"/>
  <rect x="4" y="18" width="5" height="1"/>
  <rect x="23" y="18" width="5" height="1"/>
  <rect x="4" y="19" width="5" height="1"/>
  <rect x="11" y="19" width="4" height="1"/>
  <rect x="17" y="19" width="4" height="1"/>
  <rect x="23" y="19" width="5" height="1"/>
  <rect x="4" y="20" width="5" height="1"/>
  <rect x="11" y="20" width="4" height="1"/>
  <rect x="17" y="20" width="4" height="1"/>
  <rect x="23" y="20" width="5" height="1"/>
  <rect x="4" y="21" width="5" height="1"/>
  <rect x="23" y="21" width="5" height="1"/>
  <rect x="4" y="22" width="5" height="1"/>
  <rect x="23" y="22" width="5" height="1"/>
  <rect x="4" y="23" width="24" height="1"/>
  <rect x="4" y="24" width="24" height="1"/>
  <rect x="4" y="25" width="24" height="1"/>
  <rect x="4" y="26" width="24" height="1"/>
  <rect x="4" y="27" width="24" height="1"/>
  <rect x="4" y="28" width="24" height="1"/>
  <rect x="4" y="29" width="24" height="1"/>
  <rect x="5" y="30" width="22" height="1"/>
  <rect x="5" y="31" width="22" height="1"/>
  </svg>
);

GoogleSheets.displayName = "GoogleSheets";
