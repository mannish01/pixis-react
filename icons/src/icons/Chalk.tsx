import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Chalk = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="9" width="2" height="1"/>
  <rect x="6" y="9" width="2" height="1"/>
  <rect x="16" y="9" width="1" height="1"/>
  <rect x="21" y="9" width="1" height="1"/>
  <rect x="26" y="9" width="1" height="1"/>
  <rect x="29" y="9" width="2" height="1"/>
  <rect x="1" y="10" width="3" height="1"/>
  <rect x="6" y="10" width="2" height="1"/>
  <rect x="16" y="10" width="1" height="1"/>
  <rect x="21" y="10" width="1" height="1"/>
  <rect x="29" y="10" width="1" height="1"/>
  <rect x="1" y="11" width="2" height="1"/>
  <rect x="11" y="11" width="1" height="1"/>
  <rect x="16" y="11" width="1" height="1"/>
  <rect x="21" y="11" width="1" height="1"/>
  <rect x="26" y="11" width="1" height="1"/>
  <rect x="28" y="11" width="2" height="1"/>
  <rect x="1" y="12" width="1" height="1"/>
  <rect x="11" y="12" width="1" height="1"/>
  <rect x="15" y="12" width="1" height="1"/>
  <rect x="21" y="12" width="1" height="1"/>
  <rect x="27" y="12" width="2" height="1"/>
  <rect x="1" y="13" width="1" height="1"/>
  <rect x="11" y="13" width="1" height="1"/>
  <rect x="21" y="13" width="1" height="1"/>
  <rect x="27" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="7" y="14" width="2" height="1"/>
  <rect x="14" y="14" width="1" height="1"/>
  <rect x="21" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="6" y="15" width="2" height="1"/>
  <rect x="14" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="11" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="4" height="1"/>
  <rect x="1" y="17" width="1" height="1"/>
  <rect x="11" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="17" y="17" width="2" height="1"/>
  <rect x="1" y="18" width="1" height="1"/>
  <rect x="11" y="18" width="1" height="1"/>
  <rect x="14" y="18" width="1" height="1"/>
  <rect x="18" y="18" width="1" height="1"/>
  <rect x="2" y="19" width="1" height="1"/>
  <rect x="4" y="19" width="1" height="1"/>
  <rect x="7" y="19" width="1" height="1"/>
  <rect x="11" y="19" width="1" height="1"/>
  <rect x="13" y="19" width="2" height="1"/>
  <rect x="18" y="19" width="1" height="1"/>
  <rect x="21" y="19" width="1" height="1"/>
  <rect x="23" y="19" width="1" height="1"/>
  <rect x="26" y="19" width="1" height="1"/>
  <rect x="30" y="19" width="1" height="1"/>
  <rect x="9" y="21" width="1" height="1"/>
  <rect x="18" y="21" width="1" height="1"/>
  <rect x="27" y="21" width="1" height="1"/>
  <rect x="0" y="22" width="32" height="1"/>
  </svg>
);

Chalk.displayName = "Chalk";
