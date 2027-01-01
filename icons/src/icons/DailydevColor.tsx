import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DailydevColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="7" width="4" height="1" fill="#151618"/>
  <rect x="21" y="7" width="4" height="1" fill="#151618"/>
  <rect x="6" y="8" width="6" height="1" fill="#151618"/>
  <rect x="20" y="8" width="6" height="1" fill="#151618"/>
  <rect x="5" y="9" width="8" height="1" fill="#151618"/>
  <rect x="19" y="9" width="6" height="1" fill="#151618"/>
  <rect x="25" y="9" width="2" height="1" fill="#7C7C7D"/>
  <rect x="4" y="10" width="10" height="1" fill="#151618"/>
  <rect x="18" y="10" width="7" height="1" fill="#151618"/>
  <rect x="25" y="10" width="3" height="1" fill="#7C7C7D"/>
  <rect x="3" y="11" width="12" height="1" fill="#151618"/>
  <rect x="17" y="11" width="7" height="1" fill="#151618"/>
  <rect x="24" y="11" width="5" height="1" fill="#7C7C7D"/>
  <rect x="2" y="12" width="21" height="1" fill="#151618"/>
  <rect x="23" y="12" width="7" height="1" fill="#7C7C7D"/>
  <rect x="1" y="13" width="7" height="1" fill="#151618"/>
  <rect x="10" y="13" width="12" height="1" fill="#151618"/>
  <rect x="24" y="13" width="7" height="1" fill="#7C7C7D"/>
  <rect x="0" y="14" width="7" height="1" fill="#151618"/>
  <rect x="11" y="14" width="10" height="1" fill="#151618"/>
  <rect x="25" y="14" width="7" height="1" fill="#7C7C7D"/>
  <rect x="0" y="15" width="6" height="1" fill="#151618"/>
  <rect x="12" y="15" width="8" height="1" fill="#151618"/>
  <rect x="26" y="15" width="6" height="1" fill="#7C7C7D"/>
  <rect x="0" y="16" width="6" height="1" fill="#151618"/>
  <rect x="12" y="16" width="7" height="1" fill="#151618"/>
  <rect x="26" y="16" width="6" height="1" fill="#7C7C7D"/>
  <rect x="0" y="17" width="7" height="1" fill="#151618"/>
  <rect x="11" y="17" width="7" height="1" fill="#151618"/>
  <rect x="25" y="17" width="7" height="1" fill="#7C7C7D"/>
  <rect x="1" y="18" width="7" height="1" fill="#151618"/>
  <rect x="10" y="18" width="7" height="1" fill="#151618"/>
  <rect x="24" y="18" width="7" height="1" fill="#7C7C7D"/>
  <rect x="2" y="19" width="6" height="1" fill="#151618"/>
  <rect x="8" y="19" width="1" height="1" fill="#141618"/>
  <rect x="9" y="19" width="7" height="1" fill="#151618"/>
  <rect x="23" y="19" width="7" height="1" fill="#7C7C7D"/>
  <rect x="3" y="20" width="12" height="1" fill="#151618"/>
  <rect x="22" y="20" width="7" height="1" fill="#7C7C7D"/>
  <rect x="4" y="21" width="10" height="1" fill="#151618"/>
  <rect x="21" y="21" width="7" height="1" fill="#7C7C7D"/>
  <rect x="5" y="22" width="8" height="1" fill="#151618"/>
  <rect x="21" y="22" width="6" height="1" fill="#7C7C7D"/>
  <rect x="6" y="23" width="6" height="1" fill="#151618"/>
  <rect x="21" y="23" width="5" height="1" fill="#7C7C7D"/>
  <rect x="7" y="24" width="4" height="1" fill="#151618"/>
  <rect x="21" y="24" width="4" height="1" fill="#7C7C7D"/>
  </svg>
);

DailydevColor.displayName = "DailydevColor";
