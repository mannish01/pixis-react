import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Kubernetes = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="1" width="6" height="1"/>
  <rect x="11" y="2" width="10" height="1"/>
  <rect x="9" y="3" width="14" height="1"/>
  <rect x="7" y="4" width="18" height="1"/>
  <rect x="5" y="5" width="10" height="1"/>
  <rect x="17" y="5" width="10" height="1"/>
  <rect x="3" y="6" width="12" height="1"/>
  <rect x="17" y="6" width="12" height="1"/>
  <rect x="3" y="7" width="12" height="1"/>
  <rect x="17" y="7" width="12" height="1"/>
  <rect x="3" y="8" width="10" height="1"/>
  <rect x="19" y="8" width="10" height="1"/>
  <rect x="2" y="9" width="5" height="1"/>
  <rect x="8" y="9" width="3" height="1"/>
  <rect x="21" y="9" width="3" height="1"/>
  <rect x="25" y="9" width="5" height="1"/>
  <rect x="2" y="10" width="5" height="1"/>
  <rect x="13" y="10" width="2" height="1"/>
  <rect x="17" y="10" width="2" height="1"/>
  <rect x="25" y="10" width="5" height="1"/>
  <rect x="2" y="11" width="7" height="1"/>
  <rect x="11" y="11" width="4" height="1"/>
  <rect x="17" y="11" width="4" height="1"/>
  <rect x="23" y="11" width="7" height="1"/>
  <rect x="2" y="12" width="6" height="1"/>
  <rect x="12" y="12" width="3" height="1"/>
  <rect x="17" y="12" width="3" height="1"/>
  <rect x="24" y="12" width="6" height="1"/>
  <rect x="1" y="13" width="7" height="1"/>
  <rect x="10" y="13" width="1" height="1"/>
  <rect x="14" y="13" width="1" height="1"/>
  <rect x="17" y="13" width="1" height="1"/>
  <rect x="21" y="13" width="1" height="1"/>
  <rect x="24" y="13" width="7" height="1"/>
  <rect x="1" y="14" width="7" height="1"/>
  <rect x="9" y="14" width="3" height="1"/>
  <rect x="20" y="14" width="3" height="1"/>
  <rect x="24" y="14" width="7" height="1"/>
  <rect x="1" y="15" width="6" height="1"/>
  <rect x="9" y="15" width="4" height="1"/>
  <rect x="19" y="15" width="4" height="1"/>
  <rect x="25" y="15" width="6" height="1"/>
  <rect x="1" y="16" width="6" height="1"/>
  <rect x="9" y="16" width="3" height="1"/>
  <rect x="15" y="16" width="2" height="1"/>
  <rect x="20" y="16" width="3" height="1"/>
  <rect x="25" y="16" width="6" height="1"/>
  <rect x="0" y="17" width="7" height="1"/>
  <rect x="15" y="17" width="2" height="1"/>
  <rect x="25" y="17" width="7" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="12" y="18" width="1" height="1"/>
  <rect x="19" y="18" width="1" height="1"/>
  <rect x="27" y="18" width="5" height="1"/>
  <rect x="0" y="19" width="5" height="1"/>
  <rect x="6" y="19" width="2" height="1"/>
  <rect x="10" y="19" width="3" height="1"/>
  <rect x="19" y="19" width="3" height="1"/>
  <rect x="24" y="19" width="2" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="0" y="20" width="8" height="1"/>
  <rect x="10" y="20" width="3" height="1"/>
  <rect x="15" y="20" width="2" height="1"/>
  <rect x="19" y="20" width="3" height="1"/>
  <rect x="24" y="20" width="8" height="1"/>
  <rect x="1" y="21" width="8" height="1"/>
  <rect x="11" y="21" width="2" height="1"/>
  <rect x="15" y="21" width="2" height="1"/>
  <rect x="19" y="21" width="2" height="1"/>
  <rect x="23" y="21" width="8" height="1"/>
  <rect x="2" y="22" width="8" height="1"/>
  <rect x="14" y="22" width="4" height="1"/>
  <rect x="22" y="22" width="8" height="1"/>
  <rect x="2" y="23" width="9" height="1"/>
  <rect x="21" y="23" width="9" height="1"/>
  <rect x="3" y="24" width="9" height="1"/>
  <rect x="20" y="24" width="9" height="1"/>
  <rect x="4" y="25" width="7" height="1"/>
  <rect x="12" y="25" width="8" height="1"/>
  <rect x="21" y="25" width="7" height="1"/>
  <rect x="5" y="26" width="6" height="1"/>
  <rect x="12" y="26" width="8" height="1"/>
  <rect x="21" y="26" width="6" height="1"/>
  <rect x="6" y="27" width="20" height="1"/>
  <rect x="6" y="28" width="20" height="1"/>
  <rect x="7" y="29" width="18" height="1"/>
  <rect x="8" y="30" width="16" height="1"/>
  <rect x="10" y="31" width="12" height="1"/>
  </svg>
);

Kubernetes.displayName = "Kubernetes";
