import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CodesandboxColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="13" width="5" height="1" fill="#000000"/>
  <rect x="0" y="14" width="5" height="1" fill="#000000"/>
  <rect x="6" y="14" width="3" height="1" fill="#000000"/>
  <rect x="13" y="14" width="1" height="1" fill="#000000"/>
  <rect x="16" y="14" width="3" height="1" fill="#000000"/>
  <rect x="24" y="14" width="3" height="1" fill="#000000"/>
  <rect x="0" y="15" width="1" height="1" fill="#000000"/>
  <rect x="4" y="15" width="1" height="1" fill="#000000"/>
  <rect x="6" y="15" width="26" height="1" fill="#000000"/>
  <rect x="0" y="16" width="1" height="1" fill="#000000"/>
  <rect x="4" y="16" width="1" height="1" fill="#000000"/>
  <rect x="6" y="16" width="26" height="1" fill="#000000"/>
  <rect x="0" y="17" width="5" height="1" fill="#000000"/>
  <rect x="6" y="17" width="26" height="1" fill="#000000"/>
  <rect x="0" y="18" width="5" height="1" fill="#000000"/>
  </svg>
);

CodesandboxColor.displayName = "CodesandboxColor";
