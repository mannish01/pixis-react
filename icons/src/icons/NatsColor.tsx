import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NatsColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="8" height="1" fill="#27AAE1"/>
  <rect x="8" y="12" width="8" height="1" fill="#34A574"/>
  <rect x="16" y="12" width="8" height="1" fill="#375C93"/>
  <rect x="24" y="12" width="8" height="1" fill="#8DC63F"/>
  <rect x="0" y="13" width="8" height="1" fill="#27AAE1"/>
  <rect x="8" y="13" width="8" height="1" fill="#34A574"/>
  <rect x="16" y="13" width="8" height="1" fill="#375C93"/>
  <rect x="24" y="13" width="3" height="1" fill="#8DC63F"/>
  <rect x="27" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="29" y="13" width="3" height="1" fill="#8DC63F"/>
  <rect x="0" y="14" width="1" height="1" fill="#27AAE1"/>
  <rect x="1" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="4" y="14" width="1" height="1" fill="#27AAE1"/>
  <rect x="5" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="6" y="14" width="2" height="1" fill="#27AAE1"/>
  <rect x="8" y="14" width="3" height="1" fill="#34A574"/>
  <rect x="11" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="13" y="14" width="3" height="1" fill="#34A574"/>
  <rect x="16" y="14" width="3" height="1" fill="#375C93"/>
  <rect x="19" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="14" width="3" height="1" fill="#375C93"/>
  <rect x="24" y="14" width="2" height="1" fill="#8DC63F"/>
  <rect x="26" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="27" y="14" width="5" height="1" fill="#8DC63F"/>
  <rect x="0" y="15" width="1" height="1" fill="#27AAE1"/>
  <rect x="1" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="2" y="15" width="1" height="1" fill="#27AAE1"/>
  <rect x="3" y="15" width="3" height="1" fill="#FFFFFF"/>
  <rect x="6" y="15" width="2" height="1" fill="#27AAE1"/>
  <rect x="8" y="15" width="2" height="1" fill="#34A574"/>
  <rect x="10" y="15" width="4" height="1" fill="#FFFFFF"/>
  <rect x="14" y="15" width="2" height="1" fill="#34A574"/>
  <rect x="16" y="15" width="4" height="1" fill="#375C93"/>
  <rect x="20" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="21" y="15" width="3" height="1" fill="#375C93"/>
  <rect x="24" y="15" width="4" height="1" fill="#8DC63F"/>
  <rect x="28" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="30" y="15" width="2" height="1" fill="#8DC63F"/>
  <rect x="0" y="16" width="1" height="1" fill="#27AAE1"/>
  <rect x="1" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="2" y="16" width="3" height="1" fill="#27AAE1"/>
  <rect x="5" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="6" y="16" width="2" height="1" fill="#27AAE1"/>
  <rect x="8" y="16" width="1" height="1" fill="#34A574"/>
  <rect x="9" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="16" width="6" height="1" fill="#34A574"/>
  <rect x="16" y="16" width="8" height="1" fill="#375C93"/>
  <rect x="24" y="16" width="2" height="1" fill="#8DC63F"/>
  <rect x="26" y="16" width="4" height="1" fill="#FFFFFF"/>
  <rect x="30" y="16" width="2" height="1" fill="#8DC63F"/>
  <rect x="0" y="17" width="8" height="1" fill="#27AAE1"/>
  <rect x="8" y="17" width="8" height="1" fill="#34A574"/>
  <rect x="16" y="17" width="8" height="1" fill="#375C93"/>
  <rect x="24" y="17" width="8" height="1" fill="#8DC63F"/>
  <rect x="0" y="18" width="8" height="1" fill="#27AAE1"/>
  <rect x="8" y="18" width="8" height="1" fill="#34A574"/>
  <rect x="16" y="18" width="8" height="1" fill="#375C93"/>
  <rect x="24" y="18" width="8" height="1" fill="#8DC63F"/>
  <rect x="4" y="19" width="2" height="1" fill="#27AAE1"/>
  </svg>
);

NatsColor.displayName = "NatsColor";
