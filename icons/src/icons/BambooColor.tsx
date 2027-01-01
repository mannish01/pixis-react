import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BambooColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="0" width="3" height="1" fill="#2684FF"/>
  <rect x="16" y="1" width="4" height="1" fill="#2684FF"/>
  <rect x="16" y="2" width="5" height="1" fill="#2684FF"/>
  <rect x="16" y="3" width="6" height="1" fill="#2684FF"/>
  <rect x="12" y="4" width="3" height="1" fill="#0052CC"/>
  <rect x="16" y="4" width="7" height="1" fill="#2684FF"/>
  <rect x="9" y="5" width="6" height="1" fill="#0052CC"/>
  <rect x="16" y="5" width="9" height="1" fill="#2684FF"/>
  <rect x="7" y="6" width="8" height="1" fill="#0052CC"/>
  <rect x="16" y="6" width="10" height="1" fill="#2684FF"/>
  <rect x="6" y="7" width="9" height="1" fill="#0052CC"/>
  <rect x="16" y="7" width="11" height="1" fill="#2684FF"/>
  <rect x="5" y="8" width="11" height="1" fill="#0052CC"/>
  <rect x="16" y="8" width="12" height="1" fill="#2684FF"/>
  <rect x="4" y="9" width="12" height="1" fill="#0052CC"/>
  <rect x="16" y="9" width="12" height="1" fill="#2684FF"/>
  <rect x="4" y="10" width="12" height="1" fill="#0052CC"/>
  <rect x="16" y="10" width="11" height="1" fill="#2684FF"/>
  <rect x="3" y="11" width="13" height="1" fill="#0052CC"/>
  <rect x="16" y="11" width="10" height="1" fill="#2684FF"/>
  <rect x="3" y="12" width="13" height="1" fill="#0052CC"/>
  <rect x="16" y="12" width="9" height="1" fill="#2684FF"/>
  <rect x="2" y="13" width="13" height="1" fill="#0052CC"/>
  <rect x="16" y="13" width="8" height="1" fill="#2684FF"/>
  <rect x="2" y="14" width="11" height="1" fill="#0052CC"/>
  <rect x="16" y="14" width="7" height="1" fill="#2684FF"/>
  <rect x="2" y="15" width="10" height="1" fill="#0052CC"/>
  <rect x="16" y="15" width="5" height="1" fill="#2684FF"/>
  <rect x="2" y="16" width="9" height="1" fill="#0052CC"/>
  <rect x="16" y="16" width="4" height="1" fill="#2684FF"/>
  <rect x="2" y="17" width="9" height="1" fill="#0052CC"/>
  <rect x="16" y="17" width="3" height="1" fill="#2684FF"/>
  <rect x="2" y="18" width="6" height="1" fill="#0052CC"/>
  <rect x="8" y="18" width="3" height="1" fill="#1B76F1"/>
  <rect x="16" y="18" width="2" height="1" fill="#2684FF"/>
  <rect x="21" y="18" width="9" height="1" fill="#2684FF"/>
  <rect x="2" y="19" width="9" height="1" fill="#1B76F1"/>
  <rect x="21" y="19" width="9" height="1" fill="#2684FF"/>
  <rect x="2" y="20" width="10" height="1" fill="#1B76F1"/>
  <rect x="20" y="20" width="10" height="1" fill="#2684FF"/>
  <rect x="2" y="21" width="11" height="1" fill="#1B76F1"/>
  <rect x="19" y="21" width="11" height="1" fill="#2684FF"/>
  <rect x="2" y="22" width="12" height="1" fill="#1B76F1"/>
  <rect x="18" y="22" width="12" height="1" fill="#2684FF"/>
  <rect x="3" y="23" width="13" height="1" fill="#1B76F1"/>
  <rect x="16" y="23" width="13" height="1" fill="#2684FF"/>
  <rect x="3" y="24" width="13" height="1" fill="#1B76F1"/>
  <rect x="16" y="24" width="13" height="1" fill="#2684FF"/>
  <rect x="4" y="25" width="12" height="1" fill="#1C76F1"/>
  <rect x="16" y="25" width="13" height="1" fill="#2684FF"/>
  <rect x="4" y="26" width="12" height="1" fill="#1C76F1"/>
  <rect x="16" y="26" width="12" height="1" fill="#2684FF"/>
  <rect x="5" y="27" width="11" height="1" fill="#1C76F1"/>
  <rect x="16" y="27" width="11" height="1" fill="#2684FF"/>
  <rect x="6" y="28" width="10" height="1" fill="#1C76F1"/>
  <rect x="16" y="28" width="10" height="1" fill="#2684FF"/>
  <rect x="7" y="29" width="9" height="1" fill="#1C76F1"/>
  <rect x="17" y="29" width="8" height="1" fill="#2684FF"/>
  <rect x="8" y="30" width="8" height="1" fill="#1C76F1"/>
  <rect x="17" y="30" width="7" height="1" fill="#2684FF"/>
  <rect x="10" y="31" width="1" height="1" fill="#1C76F2"/>
  <rect x="11" y="31" width="5" height="1" fill="#1C76F1"/>
  <rect x="17" y="31" width="5" height="1" fill="#2684FF"/>
  </svg>
);

BambooColor.displayName = "BambooColor";
