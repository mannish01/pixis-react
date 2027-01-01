import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const RabbitmqColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="13" width="4" height="1" fill="#FF6600"/>
  <rect x="6" y="13" width="3" height="1" fill="#FF6600"/>
  <rect x="12" y="13" width="1" height="1" fill="#FF6600"/>
  <rect x="15" y="13" width="2" height="1" fill="#FF6600"/>
  <rect x="19" y="13" width="1" height="1" fill="#FF6600"/>
  <rect x="21" y="13" width="1" height="1" fill="#FF6600"/>
  <rect x="23" y="13" width="1" height="1" fill="#A9B5AF"/>
  <rect x="26" y="13" width="6" height="1" fill="#A9B5AF"/>
  <rect x="0" y="14" width="4" height="1" fill="#FF6600"/>
  <rect x="6" y="14" width="1" height="1" fill="#FF6600"/>
  <rect x="8" y="14" width="1" height="1" fill="#FF6600"/>
  <rect x="10" y="14" width="8" height="1" fill="#FF6600"/>
  <rect x="20" y="14" width="2" height="1" fill="#FF6600"/>
  <rect x="23" y="14" width="2" height="1" fill="#A9B5AF"/>
  <rect x="26" y="14" width="6" height="1" fill="#A9B5AF"/>
  <rect x="0" y="15" width="23" height="1" fill="#FF6600"/>
  <rect x="23" y="15" width="6" height="1" fill="#A9B5AF"/>
  <rect x="31" y="15" width="1" height="1" fill="#A9B5AF"/>
  <rect x="0" y="16" width="22" height="1" fill="#FF6600"/>
  <rect x="23" y="16" width="6" height="1" fill="#A9B5AF"/>
  <rect x="31" y="16" width="1" height="1" fill="#A9B5AF"/>
  <rect x="0" y="17" width="7" height="1" fill="#FF6600"/>
  <rect x="8" y="17" width="14" height="1" fill="#FF6600"/>
  <rect x="23" y="17" width="3" height="1" fill="#A9B5AF"/>
  <rect x="27" y="17" width="5" height="1" fill="#A9B5AF"/>
  <rect x="0" y="18" width="7" height="1" fill="#FF6600"/>
  <rect x="8" y="18" width="7" height="1" fill="#FF6600"/>
  <rect x="16" y="18" width="7" height="1" fill="#FF6600"/>
  <rect x="23" y="18" width="3" height="1" fill="#A9B5AF"/>
  <rect x="27" y="18" width="5" height="1" fill="#A9B5AF"/>
  </svg>
);

RabbitmqColor.displayName = "RabbitmqColor";
