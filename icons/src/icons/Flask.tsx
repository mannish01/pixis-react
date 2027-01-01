import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Flask = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="0" width="1" height="1"/>
  <rect x="7" y="1" width="1" height="1"/>
  <rect x="6" y="2" width="4" height="1"/>
  <rect x="6" y="3" width="2" height="1"/>
  <rect x="9" y="3" width="3" height="1"/>
  <rect x="5" y="4" width="4" height="1"/>
  <rect x="13" y="4" width="1" height="1"/>
  <rect x="4" y="5" width="2" height="1"/>
  <rect x="4" y="6" width="1" height="1"/>
  <rect x="6" y="6" width="3" height="1"/>
  <rect x="4" y="7" width="4" height="1"/>
  <rect x="4" y="8" width="3" height="1"/>
  <rect x="5" y="9" width="2" height="1"/>
  <rect x="5" y="10" width="2" height="1"/>
  <rect x="5" y="11" width="5" height="1"/>
  <rect x="6" y="12" width="3" height="1"/>
  <rect x="6" y="13" width="3" height="1"/>
  <rect x="10" y="13" width="1" height="1"/>
  <rect x="7" y="14" width="2" height="1"/>
  <rect x="10" y="14" width="2" height="1"/>
  <rect x="7" y="15" width="5" height="1"/>
  <rect x="8" y="16" width="5" height="1"/>
  <rect x="9" y="17" width="5" height="1"/>
  <rect x="16" y="17" width="1" height="1"/>
  <rect x="10" y="18" width="5" height="1"/>
  <rect x="11" y="19" width="5" height="1"/>
  <rect x="19" y="19" width="1" height="1"/>
  <rect x="23" y="19" width="1" height="1"/>
  <rect x="13" y="20" width="15" height="1"/>
  <rect x="16" y="21" width="10" height="1"/>
  <rect x="4" y="24" width="2" height="1"/>
  <rect x="7" y="24" width="1" height="1"/>
  <rect x="10" y="24" width="1" height="1"/>
  <rect x="23" y="24" width="1" height="1"/>
  <rect x="4" y="25" width="1" height="1"/>
  <rect x="10" y="25" width="1" height="1"/>
  <rect x="23" y="25" width="1" height="1"/>
  <rect x="4" y="26" width="1" height="1"/>
  <rect x="10" y="26" width="1" height="1"/>
  <rect x="4" y="27" width="1" height="1"/>
  <rect x="7" y="27" width="1" height="1"/>
  <rect x="10" y="27" width="1" height="1"/>
  <rect x="15" y="27" width="1" height="1"/>
  <rect x="20" y="27" width="1" height="1"/>
  <rect x="4" y="28" width="2" height="1"/>
  <rect x="7" y="28" width="1" height="1"/>
  <rect x="10" y="28" width="1" height="1"/>
  <rect x="16" y="28" width="1" height="1"/>
  <rect x="4" y="29" width="1" height="1"/>
  <rect x="10" y="29" width="1" height="1"/>
  <rect x="15" y="29" width="2" height="1"/>
  <rect x="19" y="29" width="2" height="1"/>
  <rect x="24" y="29" width="2" height="1"/>
  <rect x="4" y="30" width="1" height="1"/>
  <rect x="10" y="30" width="1" height="1"/>
  <rect x="13" y="30" width="1" height="1"/>
  <rect x="16" y="30" width="1" height="1"/>
  <rect x="21" y="30" width="1" height="1"/>
  <rect x="26" y="30" width="1" height="1"/>
  <rect x="4" y="31" width="2" height="1"/>
  <rect x="10" y="31" width="2" height="1"/>
  <rect x="13" y="31" width="2" height="1"/>
  <rect x="16" y="31" width="1" height="1"/>
  <rect x="19" y="31" width="2" height="1"/>
  <rect x="23" y="31" width="2" height="1"/>
  <rect x="26" y="31" width="2" height="1"/>
  </svg>
);

Flask.displayName = "Flask";
