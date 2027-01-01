import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ConanIo = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="2" height="1"/>
  <rect x="12" y="1" width="7" height="1"/>
  <rect x="10" y="2" width="11" height="1"/>
  <rect x="8" y="3" width="15" height="1"/>
  <rect x="6" y="4" width="7" height="1"/>
  <rect x="20" y="4" width="5" height="1"/>
  <rect x="4" y="5" width="7" height="1"/>
  <rect x="22" y="5" width="5" height="1"/>
  <rect x="2" y="6" width="7" height="1"/>
  <rect x="13" y="6" width="7" height="1"/>
  <rect x="24" y="6" width="5" height="1"/>
  <rect x="0" y="7" width="8" height="1"/>
  <rect x="12" y="7" width="9" height="1"/>
  <rect x="25" y="7" width="6" height="1"/>
  <rect x="0" y="8" width="8" height="1"/>
  <rect x="11" y="8" width="10" height="1"/>
  <rect x="24" y="8" width="8" height="1"/>
  <rect x="0" y="9" width="8" height="1"/>
  <rect x="12" y="9" width="20" height="1"/>
  <rect x="0" y="10" width="9" height="1"/>
  <rect x="12" y="10" width="20" height="1"/>
  <rect x="0" y="11" width="10" height="1"/>
  <rect x="17" y="11" width="15" height="1"/>
  <rect x="0" y="12" width="11" height="1"/>
  <rect x="16" y="12" width="16" height="1"/>
  <rect x="0" y="13" width="32" height="1"/>
  <rect x="0" y="14" width="22" height="1"/>
  <rect x="23" y="14" width="9" height="1"/>
  <rect x="0" y="15" width="22" height="1"/>
  <rect x="23" y="15" width="9" height="1"/>
  <rect x="0" y="16" width="22" height="1"/>
  <rect x="23" y="16" width="9" height="1"/>
  <rect x="0" y="17" width="22" height="1"/>
  <rect x="23" y="17" width="9" height="1"/>
  <rect x="0" y="18" width="22" height="1"/>
  <rect x="23" y="18" width="9" height="1"/>
  <rect x="0" y="19" width="22" height="1"/>
  <rect x="23" y="19" width="9" height="1"/>
  <rect x="0" y="20" width="22" height="1"/>
  <rect x="23" y="20" width="9" height="1"/>
  <rect x="0" y="21" width="22" height="1"/>
  <rect x="23" y="21" width="9" height="1"/>
  <rect x="0" y="22" width="22" height="1"/>
  <rect x="23" y="22" width="9" height="1"/>
  <rect x="2" y="23" width="20" height="1"/>
  <rect x="23" y="23" width="8" height="1"/>
  <rect x="4" y="24" width="18" height="1"/>
  <rect x="23" y="24" width="6" height="1"/>
  <rect x="5" y="25" width="17" height="1"/>
  <rect x="23" y="25" width="5" height="1"/>
  <rect x="7" y="26" width="15" height="1"/>
  <rect x="23" y="26" width="3" height="1"/>
  <rect x="9" y="27" width="13" height="1"/>
  <rect x="10" y="28" width="12" height="1"/>
  <rect x="12" y="29" width="8" height="1"/>
  <rect x="14" y="30" width="5" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

ConanIo.displayName = "ConanIo";
