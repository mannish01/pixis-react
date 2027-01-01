import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const RancherColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="19" y="8" width="2" height="1" fill="#2453FF"/>
  <rect x="30" y="8" width="2" height="1" fill="#2453FF"/>
  <rect x="19" y="9" width="2" height="1" fill="#2453FF"/>
  <rect x="30" y="9" width="2" height="1" fill="#2453FF"/>
  <rect x="2" y="10" width="27" height="1" fill="#2453FF"/>
  <rect x="30" y="10" width="2" height="1" fill="#2453FF"/>
  <rect x="1" y="11" width="31" height="1" fill="#2453FF"/>
  <rect x="1" y="12" width="31" height="1" fill="#2453FF"/>
  <rect x="0" y="13" width="29" height="1" fill="#2453FF"/>
  <rect x="0" y="14" width="29" height="1" fill="#2453FF"/>
  <rect x="0" y="15" width="29" height="1" fill="#2453FF"/>
  <rect x="2" y="16" width="27" height="1" fill="#2453FF"/>
  <rect x="2" y="17" width="27" height="1" fill="#2453FF"/>
  <rect x="2" y="18" width="27" height="1" fill="#2453FF"/>
  <rect x="2" y="19" width="7" height="1" fill="#2453FF"/>
  <rect x="19" y="19" width="7" height="1" fill="#2453FF"/>
  <rect x="2" y="20" width="7" height="1" fill="#2453FF"/>
  <rect x="19" y="20" width="7" height="1" fill="#2453FF"/>
  <rect x="2" y="21" width="7" height="1" fill="#2453FF"/>
  <rect x="19" y="21" width="7" height="1" fill="#2453FF"/>
  <rect x="2" y="22" width="7" height="1" fill="#2453FF"/>
  <rect x="19" y="22" width="7" height="1" fill="#2453FF"/>
  <rect x="2" y="23" width="7" height="1" fill="#2453FF"/>
  <rect x="19" y="23" width="7" height="1" fill="#2453FF"/>
  </svg>
);

RancherColor.displayName = "RancherColor";
