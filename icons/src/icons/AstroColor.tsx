import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AstroColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="10" height="1" fill="#000000"/>
  <rect x="10" y="1" width="12" height="1" fill="#000000"/>
  <rect x="10" y="2" width="12" height="1" fill="#000000"/>
  <rect x="10" y="3" width="12" height="1" fill="#000000"/>
  <rect x="9" y="4" width="14" height="1" fill="#000000"/>
  <rect x="9" y="5" width="14" height="1" fill="#000000"/>
  <rect x="9" y="6" width="14" height="1" fill="#000000"/>
  <rect x="8" y="7" width="16" height="1" fill="#000000"/>
  <rect x="8" y="8" width="16" height="1" fill="#000000"/>
  <rect x="8" y="9" width="7" height="1" fill="#000000"/>
  <rect x="17" y="9" width="7" height="1" fill="#000000"/>
  <rect x="8" y="10" width="7" height="1" fill="#000000"/>
  <rect x="17" y="10" width="7" height="1" fill="#000000"/>
  <rect x="7" y="11" width="8" height="1" fill="#000000"/>
  <rect x="17" y="11" width="8" height="1" fill="#000000"/>
  <rect x="7" y="12" width="7" height="1" fill="#000000"/>
  <rect x="18" y="12" width="7" height="1" fill="#000000"/>
  <rect x="7" y="13" width="7" height="1" fill="#000000"/>
  <rect x="18" y="13" width="7" height="1" fill="#000000"/>
  <rect x="6" y="14" width="8" height="1" fill="#000000"/>
  <rect x="18" y="14" width="8" height="1" fill="#000000"/>
  <rect x="6" y="15" width="7" height="1" fill="#000000"/>
  <rect x="19" y="15" width="7" height="1" fill="#000000"/>
  <rect x="6" y="16" width="7" height="1" fill="#000000"/>
  <rect x="19" y="16" width="7" height="1" fill="#000000"/>
  <rect x="5" y="17" width="8" height="1" fill="#000000"/>
  <rect x="19" y="17" width="8" height="1" fill="#000000"/>
  <rect x="5" y="18" width="8" height="1" fill="#000000"/>
  <rect x="19" y="18" width="8" height="1" fill="#000000"/>
  <rect x="5" y="19" width="7" height="1" fill="#000000"/>
  <rect x="20" y="19" width="7" height="1" fill="#000000"/>
  <rect x="4" y="20" width="5" height="1" fill="#000000"/>
  <rect x="23" y="20" width="5" height="1" fill="#000000"/>
  <rect x="4" y="21" width="2" height="1" fill="#000000"/>
  <rect x="10" y="21" width="1" height="1" fill="#FF5D01"/>
  <rect x="26" y="21" width="2" height="1" fill="#000000"/>
  <rect x="10" y="22" width="2" height="1" fill="#FF5D01"/>
  <rect x="12" y="22" width="1" height="1" fill="#FF5D02"/>
  <rect x="20" y="22" width="2" height="1" fill="#FF5D01"/>
  <rect x="10" y="23" width="12" height="1" fill="#FF5D01"/>
  <rect x="10" y="24" width="12" height="1" fill="#FF5D01"/>
  <rect x="10" y="25" width="12" height="1" fill="#FF5D01"/>
  <rect x="10" y="26" width="11" height="1" fill="#FF5D01"/>
  <rect x="11" y="27" width="2" height="1" fill="#FF5D01"/>
  <rect x="14" y="27" width="7" height="1" fill="#FF5D01"/>
  <rect x="14" y="28" width="5" height="1" fill="#FF5D01"/>
  <rect x="15" y="29" width="3" height="1" fill="#FF5D01"/>
  <rect x="15" y="30" width="2" height="1" fill="#FF5D01"/>
  <rect x="15" y="31" width="3" height="1" fill="#FF5D01"/>
  </svg>
);

AstroColor.displayName = "AstroColor";
