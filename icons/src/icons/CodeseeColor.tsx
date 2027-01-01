import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CodeseeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="13" width="3" height="1" fill="#000000"/>
  <rect x="17" y="13" width="2" height="1" fill="#000000"/>
  <rect x="22" y="13" width="3" height="1" fill="#000000"/>
  <rect x="1" y="14" width="5" height="1" fill="#000000"/>
  <rect x="8" y="14" width="24" height="1" fill="#000000"/>
  <rect x="0" y="15" width="7" height="1" fill="#000000"/>
  <rect x="8" y="15" width="2" height="1" fill="#000000"/>
  <rect x="11" y="15" width="21" height="1" fill="#000000"/>
  <rect x="0" y="16" width="2" height="1" fill="#000000"/>
  <rect x="3" y="16" width="7" height="1" fill="#000000"/>
  <rect x="11" y="16" width="2" height="1" fill="#000000"/>
  <rect x="14" y="16" width="18" height="1" fill="#000000"/>
  <rect x="0" y="17" width="7" height="1" fill="#000000"/>
  <rect x="8" y="17" width="24" height="1" fill="#000000"/>
  <rect x="1" y="18" width="5" height="1" fill="#000000"/>
  <rect x="9" y="18" width="23" height="1" fill="#000000"/>
  </svg>
);

CodeseeColor.displayName = "CodeseeColor";
