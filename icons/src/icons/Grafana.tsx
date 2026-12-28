import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Grafana = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="17" y="0" width="1" height="1"/>
  <rect x="16" y="1" width="3" height="1"/>
  <rect x="15" y="2" width="5" height="1"/>
  <rect x="14" y="3" width="7" height="1"/>
  <rect x="12" y="4" width="15" height="1"/>
  <rect x="5" y="5" width="22" height="1"/>
  <rect x="4" y="6" width="23" height="1"/>
  <rect x="4" y="7" width="11" height="1"/>
  <rect x="24" y="7" width="4" height="1"/>
  <rect x="5" y="8" width="8" height="1"/>
  <rect x="25" y="8" width="4" height="1"/>
  <rect x="5" y="9" width="7" height="1"/>
  <rect x="27" y="9" width="2" height="1"/>
  <rect x="5" y="10" width="7" height="1"/>
  <rect x="28" y="10" width="2" height="1"/>
  <rect x="6" y="11" width="5" height="1"/>
  <rect x="18" y="11" width="5" height="1"/>
  <rect x="29" y="11" width="1" height="1"/>
  <rect x="6" y="12" width="4" height="1"/>
  <rect x="17" y="12" width="8" height="1"/>
  <rect x="29" y="12" width="1" height="1"/>
  <rect x="6" y="13" width="4" height="1"/>
  <rect x="16" y="13" width="10" height="1"/>
  <rect x="30" y="13" width="1" height="1"/>
  <rect x="5" y="14" width="5" height="1"/>
  <rect x="15" y="14" width="3" height="1"/>
  <rect x="23" y="14" width="4" height="1"/>
  <rect x="30" y="14" width="1" height="1"/>
  <rect x="5" y="15" width="5" height="1"/>
  <rect x="14" y="15" width="3" height="1"/>
  <rect x="24" y="15" width="4" height="1"/>
  <rect x="4" y="16" width="6" height="1"/>
  <rect x="14" y="16" width="2" height="1"/>
  <rect x="25" y="16" width="3" height="1"/>
  <rect x="3" y="17" width="7" height="1"/>
  <rect x="14" y="17" width="2" height="1"/>
  <rect x="25" y="17" width="3" height="1"/>
  <rect x="2" y="18" width="8" height="1"/>
  <rect x="14" y="18" width="2" height="1"/>
  <rect x="25" y="18" width="4" height="1"/>
  <rect x="1" y="19" width="9" height="1"/>
  <rect x="15" y="19" width="1" height="1"/>
  <rect x="25" y="19" width="4" height="1"/>
  <rect x="2" y="20" width="8" height="1"/>
  <rect x="15" y="20" width="2" height="1"/>
  <rect x="25" y="20" width="4" height="1"/>
  <rect x="3" y="21" width="8" height="1"/>
  <rect x="16" y="21" width="5" height="1"/>
  <rect x="25" y="21" width="5" height="1"/>
  <rect x="5" y="22" width="7" height="1"/>
  <rect x="24" y="22" width="6" height="1"/>
  <rect x="7" y="23" width="6" height="1"/>
  <rect x="23" y="23" width="7" height="1"/>
  <rect x="8" y="24" width="6" height="1"/>
  <rect x="22" y="24" width="7" height="1"/>
  <rect x="9" y="25" width="7" height="1"/>
  <rect x="20" y="25" width="7" height="1"/>
  <rect x="9" y="26" width="17" height="1"/>
  <rect x="8" y="27" width="17" height="1"/>
  <rect x="8" y="28" width="16" height="1"/>
  <rect x="9" y="29" width="5" height="1"/>
  <rect x="15" y="29" width="9" height="1"/>
  <rect x="9" y="30" width="2" height="1"/>
  <rect x="19" y="30" width="5" height="1"/>
  <rect x="21" y="31" width="2" height="1"/>
  </svg>
);

Grafana.displayName = "Grafana";
