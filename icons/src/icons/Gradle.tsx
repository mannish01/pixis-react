import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Gradle = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="25" y="4" width="3" height="1"/>
  <rect x="23" y="5" width="7" height="1"/>
  <rect x="23" y="6" width="3" height="1"/>
  <rect x="27" y="6" width="4" height="1"/>
  <rect x="28" y="7" width="3" height="1"/>
  <rect x="11" y="8" width="5" height="1"/>
  <rect x="29" y="8" width="3" height="1"/>
  <rect x="8" y="9" width="11" height="1"/>
  <rect x="29" y="9" width="3" height="1"/>
  <rect x="6" y="10" width="16" height="1"/>
  <rect x="29" y="10" width="3" height="1"/>
  <rect x="6" y="11" width="18" height="1"/>
  <rect x="28" y="11" width="4" height="1"/>
  <rect x="6" y="12" width="26" height="1"/>
  <rect x="4" y="13" width="2" height="1"/>
  <rect x="7" y="13" width="14" height="1"/>
  <rect x="22" y="13" width="9" height="1"/>
  <rect x="3" y="14" width="3" height="1"/>
  <rect x="7" y="14" width="6" height="1"/>
  <rect x="15" y="14" width="6" height="1"/>
  <rect x="22" y="14" width="9" height="1"/>
  <rect x="3" y="15" width="4" height="1"/>
  <rect x="8" y="15" width="4" height="1"/>
  <rect x="14" y="15" width="16" height="1"/>
  <rect x="2" y="16" width="5" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="17" height="1"/>
  <rect x="1" y="17" width="8" height="1"/>
  <rect x="10" y="17" width="18" height="1"/>
  <rect x="1" y="18" width="26" height="1"/>
  <rect x="1" y="19" width="25" height="1"/>
  <rect x="0" y="20" width="25" height="1"/>
  <rect x="0" y="21" width="24" height="1"/>
  <rect x="0" y="22" width="24" height="1"/>
  <rect x="0" y="23" width="23" height="1"/>
  <rect x="0" y="24" width="6" height="1"/>
  <rect x="7" y="24" width="9" height="1"/>
  <rect x="17" y="24" width="6" height="1"/>
  <rect x="0" y="25" width="4" height="1"/>
  <rect x="9" y="25" width="5" height="1"/>
  <rect x="19" y="25" width="4" height="1"/>
  <rect x="0" y="26" width="4" height="1"/>
  <rect x="10" y="26" width="3" height="1"/>
  <rect x="20" y="26" width="3" height="1"/>
  <rect x="1" y="27" width="2" height="1"/>
  <rect x="10" y="27" width="3" height="1"/>
  <rect x="20" y="27" width="3" height="1"/>
  </svg>
);

Gradle.displayName = "Gradle";
