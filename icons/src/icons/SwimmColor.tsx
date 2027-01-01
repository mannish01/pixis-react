import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SwimmColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="11" width="3" height="1" fill="#4154FF"/>
  <rect x="13" y="12" width="3" height="1" fill="#4154FF"/>
  <rect x="14" y="13" width="2" height="1" fill="#4154FF"/>
  <rect x="0" y="14" width="8" height="1" fill="#4154FF"/>
  <rect x="9" y="14" width="3" height="1" fill="#4154FF"/>
  <rect x="13" y="14" width="1" height="1" fill="#4153FF"/>
  <rect x="14" y="14" width="2" height="1" fill="#4154FF"/>
  <rect x="18" y="14" width="14" height="1" fill="#4154FF"/>
  <rect x="0" y="15" width="8" height="1" fill="#4154FF"/>
  <rect x="9" y="15" width="3" height="1" fill="#4154FF"/>
  <rect x="14" y="15" width="3" height="1" fill="#4154FF"/>
  <rect x="18" y="15" width="14" height="1" fill="#4154FF"/>
  <rect x="0" y="16" width="4" height="1" fill="#4154FF"/>
  <rect x="6" y="16" width="7" height="1" fill="#4154FF"/>
  <rect x="14" y="16" width="3" height="1" fill="#4154FF"/>
  <rect x="18" y="16" width="14" height="1" fill="#4154FF"/>
  <rect x="0" y="17" width="5" height="1" fill="#4154FF"/>
  <rect x="6" y="17" width="7" height="1" fill="#4154FF"/>
  <rect x="14" y="17" width="3" height="1" fill="#4154FF"/>
  <rect x="18" y="17" width="3" height="1" fill="#4154FF"/>
  <rect x="22" y="17" width="3" height="1" fill="#4154FF"/>
  <rect x="26" y="17" width="3" height="1" fill="#4154FF"/>
  <rect x="30" y="17" width="2" height="1" fill="#4154FF"/>
  <rect x="1" y="18" width="4" height="1" fill="#4154FF"/>
  <rect x="6" y="18" width="7" height="1" fill="#4154FF"/>
  <rect x="15" y="18" width="6" height="1" fill="#4154FF"/>
  <rect x="22" y="18" width="3" height="1" fill="#4154FF"/>
  <rect x="26" y="18" width="3" height="1" fill="#4154FF"/>
  <rect x="30" y="18" width="2" height="1" fill="#4154FF"/>
  <rect x="0" y="19" width="5" height="1" fill="#4154FF"/>
  <rect x="7" y="19" width="6" height="1" fill="#4154FF"/>
  <rect x="15" y="19" width="6" height="1" fill="#4154FF"/>
  <rect x="22" y="19" width="3" height="1" fill="#4154FF"/>
  <rect x="26" y="19" width="3" height="1" fill="#4154FF"/>
  <rect x="30" y="19" width="2" height="1" fill="#4154FF"/>
  <rect x="0" y="20" width="5" height="1" fill="#4154FF"/>
  <rect x="7" y="20" width="3" height="1" fill="#4154FF"/>
  <rect x="11" y="20" width="2" height="1" fill="#4154FF"/>
  <rect x="15" y="20" width="6" height="1" fill="#4154FF"/>
  <rect x="22" y="20" width="3" height="1" fill="#4154FF"/>
  <rect x="26" y="20" width="3" height="1" fill="#4154FF"/>
  <rect x="30" y="20" width="2" height="1" fill="#4154FF"/>
  </svg>
);

SwimmColor.displayName = "SwimmColor";
