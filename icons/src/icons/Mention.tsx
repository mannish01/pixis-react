import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Mention = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="13" width="4" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="21" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="8" y="15" width="1" height="1"/>
  <rect x="10" y="15" width="1" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="14" y="15" width="2" height="1"/>
  <rect x="17" y="15" width="1" height="1"/>
  <rect x="19" y="15" width="1" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="1" height="1"/>
  <rect x="25" y="15" width="1" height="1"/>
  <rect x="27" y="15" width="1" height="1"/>
  <rect x="29" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="4" y="16" width="2" height="1"/>
  <rect x="8" y="16" width="1" height="1"/>
  <rect x="10" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="3" height="1"/>
  <rect x="17" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="1" height="1"/>
  <rect x="21" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="1" height="1"/>
  <rect x="25" y="16" width="1" height="1"/>
  <rect x="27" y="16" width="1" height="1"/>
  <rect x="29" y="16" width="1" height="1"/>
  <rect x="31" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="6" height="1"/>
  <rect x="8" y="17" width="1" height="1"/>
  <rect x="10" y="17" width="1" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="2" height="1"/>
  <rect x="17" y="17" width="1" height="1"/>
  <rect x="19" y="17" width="1" height="1"/>
  <rect x="21" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="25" y="17" width="5" height="1"/>
  <rect x="31" y="17" width="1" height="1"/>
  <rect x="1" y="18" width="4" height="1"/>
  </svg>
);

Mention.displayName = "Mention";
