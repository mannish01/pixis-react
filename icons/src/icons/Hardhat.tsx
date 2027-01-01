import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Hardhat = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="13" width="4" height="1"/>
  <rect x="2" y="14" width="6" height="1"/>
  <rect x="23" y="14" width="2" height="1"/>
  <rect x="1" y="15" width="3" height="1"/>
  <rect x="6" y="15" width="3" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="14" y="15" width="1" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="19" y="15" width="1" height="1"/>
  <rect x="21" y="15" width="4" height="1"/>
  <rect x="26" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="2" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="1" y="16" width="3" height="1"/>
  <rect x="5" y="16" width="4" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="1" height="1"/>
  <rect x="16" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="2" height="1"/>
  <rect x="26" y="16" width="1" height="1"/>
  <rect x="29" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="9" height="1"/>
  <rect x="16" y="17" width="1" height="1"/>
  <rect x="21" y="17" width="1" height="1"/>
  <rect x="29" y="17" width="1" height="1"/>
  <rect x="31" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="9" height="1"/>
  </svg>
);

Hardhat.displayName = "Hardhat";
