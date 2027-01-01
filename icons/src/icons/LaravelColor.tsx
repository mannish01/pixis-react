import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LaravelColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="0" width="4" height="1" fill="#FF2D20"/>
  <rect x="3" y="1" width="8" height="1" fill="#FF2D20"/>
  <rect x="1" y="2" width="5" height="1" fill="#FF2D20"/>
  <rect x="8" y="2" width="5" height="1" fill="#FF2D20"/>
  <rect x="0" y="3" width="4" height="1" fill="#FF2D20"/>
  <rect x="10" y="3" width="4" height="1" fill="#FF2D20"/>
  <rect x="23" y="3" width="4" height="1" fill="#FF2D20"/>
  <rect x="0" y="4" width="4" height="1" fill="#FF2D20"/>
  <rect x="10" y="4" width="4" height="1" fill="#FF2D20"/>
  <rect x="22" y="4" width="6" height="1" fill="#FF2D20"/>
  <rect x="0" y="5" width="6" height="1" fill="#FF2D20"/>
  <rect x="8" y="5" width="6" height="1" fill="#FF2D20"/>
  <rect x="20" y="5" width="5" height="1" fill="#FF2D20"/>
  <rect x="25" y="5" width="1" height="1" fill="#FF2E1F"/>
  <rect x="26" y="5" width="4" height="1" fill="#FF2D20"/>
  <rect x="0" y="6" width="2" height="1" fill="#FF2D20"/>
  <rect x="3" y="6" width="8" height="1" fill="#FF2D20"/>
  <rect x="12" y="6" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="6" width="5" height="1" fill="#FF2D20"/>
  <rect x="27" y="6" width="5" height="1" fill="#FF2D20"/>
  <rect x="0" y="7" width="2" height="1" fill="#FF2D20"/>
  <rect x="5" y="7" width="4" height="1" fill="#FF2D20"/>
  <rect x="12" y="7" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="7" width="4" height="1" fill="#FF2D20"/>
  <rect x="28" y="7" width="1" height="1" fill="#FF2E20"/>
  <rect x="29" y="7" width="3" height="1" fill="#FF2D20"/>
  <rect x="0" y="8" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="8" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="8" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="8" width="5" height="1" fill="#FF2D20"/>
  <rect x="27" y="8" width="5" height="1" fill="#FF2D20"/>
  <rect x="0" y="9" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="9" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="9" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="9" width="14" height="1" fill="#FF2D20"/>
  <rect x="0" y="10" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="10" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="10" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="10" width="2" height="1" fill="#FF2D20"/>
  <rect x="22" y="10" width="6" height="1" fill="#FF2D20"/>
  <rect x="30" y="10" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="11" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="11" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="11" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="11" width="2" height="1" fill="#FF2D20"/>
  <rect x="24" y="11" width="2" height="1" fill="#FF2D20"/>
  <rect x="30" y="11" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="12" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="12" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="12" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="12" width="2" height="1" fill="#FF2D20"/>
  <rect x="24" y="12" width="2" height="1" fill="#FF2D20"/>
  <rect x="30" y="12" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="13" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="13" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="13" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="13" width="2" height="1" fill="#FF2D20"/>
  <rect x="24" y="13" width="2" height="1" fill="#FF2D20"/>
  <rect x="30" y="13" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="14" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="14" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="14" width="2" height="1" fill="#FF2D20"/>
  <rect x="16" y="14" width="6" height="1" fill="#FF2D20"/>
  <rect x="24" y="14" width="2" height="1" fill="#FF2D20"/>
  <rect x="28" y="14" width="4" height="1" fill="#FF2D20"/>
  <rect x="0" y="15" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="15" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="15" width="2" height="1" fill="#FF2D20"/>
  <rect x="14" y="15" width="1" height="1" fill="#FF2E20"/>
  <rect x="15" y="15" width="11" height="1" fill="#FF2D20"/>
  <rect x="27" y="15" width="4" height="1" fill="#FF2D20"/>
  <rect x="0" y="16" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="16" width="2" height="1" fill="#FF2D20"/>
  <rect x="12" y="16" width="5" height="1" fill="#FF2D20"/>
  <rect x="21" y="16" width="8" height="1" fill="#FF2D20"/>
  <rect x="0" y="17" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="17" width="2" height="1" fill="#FF2D20"/>
  <rect x="11" y="17" width="5" height="1" fill="#FF2D20"/>
  <rect x="22" y="17" width="6" height="1" fill="#FF2D20"/>
  <rect x="0" y="18" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="18" width="2" height="1" fill="#FF2D20"/>
  <rect x="9" y="18" width="5" height="1" fill="#FF2D20"/>
  <rect x="21" y="18" width="5" height="1" fill="#FF2D20"/>
  <rect x="0" y="19" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="19" width="6" height="1" fill="#FF2D20"/>
  <rect x="20" y="19" width="6" height="1" fill="#FF2D20"/>
  <rect x="0" y="20" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="20" width="4" height="1" fill="#FF2D20"/>
  <rect x="18" y="20" width="4" height="1" fill="#FF2D20"/>
  <rect x="24" y="20" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="21" width="2" height="1" fill="#FF2D20"/>
  <rect x="6" y="21" width="4" height="1" fill="#FF2D20"/>
  <rect x="16" y="21" width="5" height="1" fill="#FF2D20"/>
  <rect x="24" y="21" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="22" width="2" height="1" fill="#FF2D20"/>
  <rect x="7" y="22" width="5" height="1" fill="#FF2D20"/>
  <rect x="14" y="22" width="5" height="1" fill="#FF2D20"/>
  <rect x="24" y="22" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="23" width="2" height="1" fill="#FF2D20"/>
  <rect x="9" y="23" width="8" height="1" fill="#FF2D20"/>
  <rect x="24" y="23" width="2" height="1" fill="#FF2D20"/>
  <rect x="0" y="24" width="3" height="1" fill="#FF2D20"/>
  <rect x="11" y="24" width="4" height="1" fill="#FF2D20"/>
  <rect x="23" y="24" width="3" height="1" fill="#FF2D20"/>
  <rect x="0" y="25" width="5" height="1" fill="#FF2D20"/>
  <rect x="12" y="25" width="2" height="1" fill="#FF2D20"/>
  <rect x="21" y="25" width="5" height="1" fill="#FF2D20"/>
  <rect x="2" y="26" width="5" height="1" fill="#FF2D20"/>
  <rect x="12" y="26" width="2" height="1" fill="#FF2D20"/>
  <rect x="19" y="26" width="5" height="1" fill="#FF2D20"/>
  <rect x="4" y="27" width="4" height="1" fill="#FF2D20"/>
  <rect x="12" y="27" width="2" height="1" fill="#FF2D20"/>
  <rect x="18" y="27" width="4" height="1" fill="#FF2D20"/>
  <rect x="5" y="28" width="5" height="1" fill="#FF2D20"/>
  <rect x="12" y="28" width="2" height="1" fill="#FF2D20"/>
  <rect x="16" y="28" width="4" height="1" fill="#FF2D20"/>
  <rect x="20" y="28" width="1" height="1" fill="#FF2D21"/>
  <rect x="7" y="29" width="12" height="1" fill="#FF2D20"/>
  <rect x="9" y="30" width="8" height="1" fill="#FF2D20"/>
  <rect x="11" y="31" width="4" height="1" fill="#FF2D20"/>
  </svg>
);

LaravelColor.displayName = "LaravelColor";
