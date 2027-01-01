import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Datadog = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="23" y="0" width="4" height="1"/>
  <rect x="14" y="1" width="13" height="1"/>
  <rect x="6" y="2" width="14" height="1"/>
  <rect x="21" y="2" width="7" height="1"/>
  <rect x="1" y="3" width="18" height="1"/>
  <rect x="22" y="3" width="6" height="1"/>
  <rect x="1" y="4" width="5" height="1"/>
  <rect x="10" y="4" width="3" height="1"/>
  <rect x="16" y="4" width="1" height="1"/>
  <rect x="23" y="4" width="5" height="1"/>
  <rect x="1" y="5" width="4" height="1"/>
  <rect x="24" y="5" width="4" height="1"/>
  <rect x="1" y="6" width="4" height="1"/>
  <rect x="21" y="6" width="1" height="1"/>
  <rect x="24" y="6" width="4" height="1"/>
  <rect x="2" y="7" width="2" height="1"/>
  <rect x="21" y="7" width="7" height="1"/>
  <rect x="2" y="8" width="2" height="1"/>
  <rect x="22" y="8" width="6" height="1"/>
  <rect x="2" y="9" width="3" height="1"/>
  <rect x="10" y="9" width="1" height="1"/>
  <rect x="20" y="9" width="8" height="1"/>
  <rect x="2" y="10" width="4" height="1"/>
  <rect x="9" y="10" width="2" height="1"/>
  <rect x="13" y="10" width="3" height="1"/>
  <rect x="21" y="10" width="7" height="1"/>
  <rect x="2" y="11" width="8" height="1"/>
  <rect x="13" y="11" width="3" height="1"/>
  <rect x="22" y="11" width="6" height="1"/>
  <rect x="2" y="12" width="5" height="1"/>
  <rect x="23" y="12" width="6" height="1"/>
  <rect x="2" y="13" width="5" height="1"/>
  <rect x="24" y="13" width="5" height="1"/>
  <rect x="2" y="14" width="5" height="1"/>
  <rect x="20" y="14" width="3" height="1"/>
  <rect x="24" y="14" width="5" height="1"/>
  <rect x="3" y="15" width="5" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="24" y="15" width="5" height="1"/>
  <rect x="3" y="16" width="6" height="1"/>
  <rect x="24" y="16" width="6" height="1"/>
  <rect x="3" y="17" width="7" height="1"/>
  <rect x="21" y="17" width="4" height="1"/>
  <rect x="29" y="17" width="1" height="1"/>
  <rect x="3" y="18" width="7" height="1"/>
  <rect x="15" y="18" width="6" height="1"/>
  <rect x="29" y="18" width="1" height="1"/>
  <rect x="3" y="19" width="7" height="1"/>
  <rect x="14" y="19" width="1" height="1"/>
  <rect x="18" y="19" width="1" height="1"/>
  <rect x="29" y="19" width="1" height="1"/>
  <rect x="3" y="20" width="7" height="1"/>
  <rect x="14" y="20" width="1" height="1"/>
  <rect x="27" y="20" width="1" height="1"/>
  <rect x="29" y="20" width="1" height="1"/>
  <rect x="3" y="21" width="6" height="1"/>
  <rect x="14" y="21" width="1" height="1"/>
  <rect x="23" y="21" width="1" height="1"/>
  <rect x="27" y="21" width="1" height="1"/>
  <rect x="29" y="21" width="1" height="1"/>
  <rect x="3" y="22" width="5" height="1"/>
  <rect x="14" y="22" width="1" height="1"/>
  <rect x="23" y="22" width="5" height="1"/>
  <rect x="29" y="22" width="1" height="1"/>
  <rect x="4" y="23" width="3" height="1"/>
  <rect x="14" y="23" width="1" height="1"/>
  <rect x="22" y="23" width="8" height="1"/>
  <rect x="4" y="24" width="2" height="1"/>
  <rect x="14" y="24" width="1" height="1"/>
  <rect x="18" y="24" width="13" height="1"/>
  <rect x="4" y="25" width="2" height="1"/>
  <rect x="12" y="25" width="1" height="1"/>
  <rect x="18" y="25" width="11" height="1"/>
  <rect x="30" y="25" width="1" height="1"/>
  <rect x="4" y="26" width="2" height="1"/>
  <rect x="13" y="26" width="1" height="1"/>
  <rect x="17" y="26" width="10" height="1"/>
  <rect x="30" y="26" width="1" height="1"/>
  <rect x="4" y="27" width="2" height="1"/>
  <rect x="13" y="27" width="9" height="1"/>
  <rect x="27" y="27" width="4" height="1"/>
  <rect x="4" y="28" width="3" height="1"/>
  <rect x="13" y="28" width="1" height="1"/>
  <rect x="15" y="28" width="1" height="1"/>
  <rect x="21" y="28" width="8" height="1"/>
  <rect x="13" y="29" width="1" height="1"/>
  <rect x="15" y="29" width="6" height="1"/>
  <rect x="12" y="30" width="1" height="1"/>
  <rect x="9" y="31" width="4" height="1"/>
  </svg>
);

Datadog.displayName = "Datadog";
