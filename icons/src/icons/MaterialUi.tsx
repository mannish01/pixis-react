import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MaterialUi = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="2" width="2" height="1"/>
  <rect x="21" y="2" width="2" height="1"/>
  <rect x="30" y="2" width="2" height="1"/>
  <rect x="0" y="3" width="3" height="1"/>
  <rect x="19" y="3" width="4" height="1"/>
  <rect x="29" y="3" width="3" height="1"/>
  <rect x="0" y="4" width="5" height="1"/>
  <rect x="18" y="4" width="5" height="1"/>
  <rect x="28" y="4" width="4" height="1"/>
  <rect x="0" y="5" width="7" height="1"/>
  <rect x="16" y="5" width="7" height="1"/>
  <rect x="28" y="5" width="4" height="1"/>
  <rect x="0" y="6" width="9" height="1"/>
  <rect x="14" y="6" width="9" height="1"/>
  <rect x="28" y="6" width="4" height="1"/>
  <rect x="0" y="7" width="10" height="1"/>
  <rect x="12" y="7" width="11" height="1"/>
  <rect x="28" y="7" width="3" height="1"/>
  <rect x="0" y="8" width="23" height="1"/>
  <rect x="28" y="8" width="1" height="1"/>
  <rect x="0" y="9" width="23" height="1"/>
  <rect x="0" y="10" width="5" height="1"/>
  <rect x="7" y="10" width="9" height="1"/>
  <rect x="18" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="5" height="1"/>
  <rect x="8" y="11" width="7" height="1"/>
  <rect x="18" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="5" height="1"/>
  <rect x="10" y="12" width="3" height="1"/>
  <rect x="18" y="12" width="5" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="18" y="13" width="5" height="1"/>
  <rect x="29" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="18" y="14" width="5" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="18" y="15" width="5" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="17" y="16" width="6" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="15" y="17" width="8" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="1" y="18" width="4" height="1"/>
  <rect x="13" y="18" width="9" height="1"/>
  <rect x="27" y="18" width="5" height="1"/>
  <rect x="2" y="19" width="2" height="1"/>
  <rect x="12" y="19" width="9" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="11" y="20" width="8" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="11" y="21" width="6" height="1"/>
  <rect x="26" y="21" width="6" height="1"/>
  <rect x="11" y="22" width="6" height="1"/>
  <rect x="24" y="22" width="8" height="1"/>
  <rect x="11" y="23" width="7" height="1"/>
  <rect x="23" y="23" width="9" height="1"/>
  <rect x="12" y="24" width="8" height="1"/>
  <rect x="21" y="24" width="9" height="1"/>
  <rect x="13" y="25" width="15" height="1"/>
  <rect x="15" y="26" width="12" height="1"/>
  <rect x="16" y="27" width="9" height="1"/>
  <rect x="18" y="28" width="5" height="1"/>
  <rect x="20" y="29" width="1" height="1"/>
  </svg>
);

MaterialUi.displayName = "MaterialUi";
