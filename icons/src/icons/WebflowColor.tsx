import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const WebflowColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="11" width="1" height="1" fill="#4353FF"/>
  <rect x="11" y="12" width="2" height="1" fill="#4353FF"/>
  <rect x="16" y="12" width="5" height="1" fill="#4353FF"/>
  <rect x="8" y="13" width="2" height="1" fill="#4353FF"/>
  <rect x="11" y="13" width="4" height="1" fill="#4353FF"/>
  <rect x="16" y="13" width="5" height="1" fill="#4353FF"/>
  <rect x="22" y="13" width="2" height="1" fill="#4353FF"/>
  <rect x="0" y="14" width="4" height="1" fill="#4353FF"/>
  <rect x="4" y="14" width="1" height="1" fill="#4454FF"/>
  <rect x="5" y="14" width="27" height="1" fill="#4353FF"/>
  <rect x="0" y="15" width="32" height="1" fill="#4353FF"/>
  <rect x="0" y="16" width="32" height="1" fill="#4353FF"/>
  <rect x="0" y="17" width="31" height="1" fill="#4353FF"/>
  <rect x="0" y="18" width="5" height="1" fill="#4353FF"/>
  <rect x="6" y="18" width="14" height="1" fill="#4353FF"/>
  <rect x="21" y="18" width="4" height="1" fill="#4353FF"/>
  <rect x="26" y="18" width="5" height="1" fill="#4353FF"/>
  <rect x="15" y="19" width="2" height="1" fill="#4353FF"/>
  <rect x="18" y="19" width="1" height="1" fill="#4353FF"/>
  </svg>
);

WebflowColor.displayName = "WebflowColor";
