import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GradleColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="24" y="4" width="6" height="1" fill="#02303A"/>
  <rect x="23" y="5" width="8" height="1" fill="#02303A"/>
  <rect x="23" y="6" width="9" height="1" fill="#02303A"/>
  <rect x="23" y="7" width="2" height="1" fill="#02303A"/>
  <rect x="28" y="7" width="4" height="1" fill="#02303A"/>
  <rect x="9" y="8" width="9" height="1" fill="#02303A"/>
  <rect x="28" y="8" width="4" height="1" fill="#02303A"/>
  <rect x="6" y="9" width="15" height="1" fill="#02303A"/>
  <rect x="29" y="9" width="3" height="1" fill="#02303A"/>
  <rect x="5" y="10" width="18" height="1" fill="#02303A"/>
  <rect x="28" y="10" width="4" height="1" fill="#02303A"/>
  <rect x="5" y="11" width="20" height="1" fill="#02303A"/>
  <rect x="27" y="11" width="5" height="1" fill="#02303A"/>
  <rect x="5" y="12" width="27" height="1" fill="#02303A"/>
  <rect x="3" y="13" width="29" height="1" fill="#02303A"/>
  <rect x="3" y="14" width="28" height="1" fill="#02303A"/>
  <rect x="2" y="15" width="29" height="1" fill="#02303A"/>
  <rect x="1" y="16" width="29" height="1" fill="#02303A"/>
  <rect x="1" y="17" width="28" height="1" fill="#02303A"/>
  <rect x="0" y="18" width="28" height="1" fill="#02303A"/>
  <rect x="0" y="19" width="27" height="1" fill="#02303A"/>
  <rect x="0" y="20" width="26" height="1" fill="#02303A"/>
  <rect x="0" y="21" width="25" height="1" fill="#02303A"/>
  <rect x="0" y="22" width="24" height="1" fill="#02303A"/>
  <rect x="0" y="23" width="24" height="1" fill="#02303A"/>
  <rect x="0" y="24" width="24" height="1" fill="#02303A"/>
  <rect x="0" y="25" width="5" height="1" fill="#02303A"/>
  <rect x="8" y="25" width="7" height="1" fill="#02303A"/>
  <rect x="18" y="25" width="6" height="1" fill="#02303A"/>
  <rect x="0" y="26" width="4" height="1" fill="#02303A"/>
  <rect x="9" y="26" width="5" height="1" fill="#02303A"/>
  <rect x="19" y="26" width="4" height="1" fill="#02303A"/>
  <rect x="0" y="27" width="4" height="1" fill="#02303A"/>
  <rect x="10" y="27" width="4" height="1" fill="#02303A"/>
  <rect x="19" y="27" width="4" height="1" fill="#02303A"/>
  </svg>
);

GradleColor.displayName = "GradleColor";
