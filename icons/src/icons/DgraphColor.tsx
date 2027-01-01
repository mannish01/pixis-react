import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DgraphColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="18" y="0" width="6" height="1" fill="#FF1801"/>
  <rect x="17" y="1" width="8" height="1" fill="#FF1801"/>
  <rect x="14" y="2" width="6" height="1" fill="#FF1801"/>
  <rect x="22" y="2" width="3" height="1" fill="#FF1801"/>
  <rect x="10" y="3" width="1" height="1" fill="#FF1800"/>
  <rect x="11" y="3" width="8" height="1" fill="#FF1801"/>
  <rect x="23" y="3" width="2" height="1" fill="#FF1801"/>
  <rect x="8" y="4" width="3" height="1" fill="#FF1800"/>
  <rect x="11" y="4" width="8" height="1" fill="#FF1801"/>
  <rect x="22" y="4" width="1" height="1" fill="#FF1802"/>
  <rect x="23" y="4" width="2" height="1" fill="#FF1801"/>
  <rect x="7" y="5" width="4" height="1" fill="#FF1800"/>
  <rect x="11" y="5" width="9" height="1" fill="#FF1801"/>
  <rect x="22" y="5" width="3" height="1" fill="#FF1801"/>
  <rect x="6" y="6" width="5" height="1" fill="#FF1800"/>
  <rect x="11" y="6" width="15" height="1" fill="#FF1801"/>
  <rect x="5" y="7" width="6" height="1" fill="#FF1800"/>
  <rect x="11" y="7" width="16" height="1" fill="#FF1801"/>
  <rect x="4" y="8" width="7" height="1" fill="#FF1800"/>
  <rect x="11" y="8" width="7" height="1" fill="#FF1801"/>
  <rect x="19" y="8" width="9" height="1" fill="#FF1801"/>
  <rect x="4" y="9" width="7" height="1" fill="#FF1800"/>
  <rect x="11" y="9" width="6" height="1" fill="#FF1801"/>
  <rect x="18" y="9" width="10" height="1" fill="#FF1801"/>
  <rect x="3" y="10" width="8" height="1" fill="#FF1800"/>
  <rect x="11" y="10" width="6" height="1" fill="#FF1801"/>
  <rect x="18" y="10" width="11" height="1" fill="#FF1801"/>
  <rect x="3" y="11" width="8" height="1" fill="#FF1800"/>
  <rect x="11" y="11" width="5" height="1" fill="#FF1801"/>
  <rect x="20" y="11" width="9" height="1" fill="#FF1801"/>
  <rect x="3" y="12" width="8" height="1" fill="#FF1800"/>
  <rect x="11" y="12" width="4" height="1" fill="#FF1801"/>
  <rect x="19" y="12" width="10" height="1" fill="#FF1801"/>
  <rect x="2" y="13" width="9" height="1" fill="#FF1800"/>
  <rect x="11" y="13" width="3" height="1" fill="#FF1801"/>
  <rect x="18" y="13" width="11" height="1" fill="#FF1801"/>
  <rect x="29" y="13" width="1" height="1" fill="#FF1802"/>
  <rect x="2" y="14" width="9" height="1" fill="#FF1800"/>
  <rect x="11" y="14" width="4" height="1" fill="#FF1801"/>
  <rect x="18" y="14" width="11" height="1" fill="#FF1801"/>
  <rect x="29" y="14" width="1" height="1" fill="#FF1802"/>
  <rect x="2" y="15" width="9" height="1" fill="#FF1800"/>
  <rect x="11" y="15" width="4" height="1" fill="#FF1801"/>
  <rect x="17" y="15" width="12" height="1" fill="#FF1801"/>
  <rect x="29" y="15" width="1" height="1" fill="#FF1802"/>
  <rect x="2" y="16" width="9" height="1" fill="#FF1800"/>
  <rect x="11" y="16" width="3" height="1" fill="#FF1801"/>
  <rect x="19" y="16" width="10" height="1" fill="#FF1801"/>
  <rect x="29" y="16" width="1" height="1" fill="#FF1802"/>
  <rect x="2" y="17" width="9" height="1" fill="#FF1800"/>
  <rect x="11" y="17" width="3" height="1" fill="#FF1801"/>
  <rect x="18" y="17" width="11" height="1" fill="#FF1801"/>
  <rect x="29" y="17" width="1" height="1" fill="#FF1802"/>
  <rect x="2" y="18" width="9" height="1" fill="#FF1800"/>
  <rect x="11" y="18" width="2" height="1" fill="#FF1801"/>
  <rect x="17" y="18" width="12" height="1" fill="#FF1801"/>
  <rect x="29" y="18" width="1" height="1" fill="#FF1802"/>
  <rect x="2" y="19" width="10" height="1" fill="#FF1800"/>
  <rect x="16" y="19" width="13" height="1" fill="#FF1801"/>
  <rect x="29" y="19" width="1" height="1" fill="#FF1802"/>
  <rect x="3" y="20" width="8" height="1" fill="#FF1800"/>
  <rect x="11" y="20" width="2" height="1" fill="#FF1801"/>
  <rect x="15" y="20" width="14" height="1" fill="#FF1801"/>
  <rect x="3" y="21" width="8" height="1" fill="#FF1800"/>
  <rect x="11" y="21" width="2" height="1" fill="#FF1801"/>
  <rect x="14" y="21" width="15" height="1" fill="#FF1801"/>
  <rect x="3" y="22" width="8" height="1" fill="#FF1800"/>
  <rect x="11" y="22" width="18" height="1" fill="#FF1801"/>
  <rect x="4" y="23" width="8" height="1" fill="#FF1800"/>
  <rect x="13" y="23" width="15" height="1" fill="#FF1801"/>
  <rect x="4" y="24" width="8" height="1" fill="#FF1800"/>
  <rect x="12" y="24" width="16" height="1" fill="#FF1801"/>
  <rect x="5" y="25" width="6" height="1" fill="#FF1800"/>
  <rect x="11" y="25" width="16" height="1" fill="#FF1801"/>
  <rect x="5" y="26" width="4" height="1" fill="#FF1800"/>
  <rect x="11" y="26" width="15" height="1" fill="#FF1801"/>
  <rect x="5" y="27" width="3" height="1" fill="#FF1800"/>
  <rect x="11" y="27" width="14" height="1" fill="#FF1801"/>
  <rect x="5" y="28" width="3" height="1" fill="#FF1800"/>
  <rect x="11" y="28" width="12" height="1" fill="#FF1801"/>
  <rect x="5" y="29" width="3" height="1" fill="#FF1800"/>
  <rect x="11" y="29" width="10" height="1" fill="#FF1801"/>
  <rect x="6" y="30" width="5" height="1" fill="#FF1800"/>
  <rect x="11" y="30" width="2" height="1" fill="#FF1801"/>
  <rect x="6" y="31" width="5" height="1" fill="#FF1800"/>
  <rect x="11" y="31" width="2" height="1" fill="#FF1801"/>
  </svg>
);

DgraphColor.displayName = "DgraphColor";
