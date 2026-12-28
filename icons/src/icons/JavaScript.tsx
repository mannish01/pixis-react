import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const JavaScript = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="32" height="1"/>
  <rect x="0" y="1" width="32" height="1"/>
  <rect x="0" y="2" width="32" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="32" height="1"/>
  <rect x="0" y="8" width="32" height="1"/>
  <rect x="0" y="9" width="32" height="1"/>
  <rect x="0" y="10" width="32" height="1"/>
  <rect x="0" y="11" width="32" height="1"/>
  <rect x="0" y="12" width="32" height="1"/>
  <rect x="0" y="13" width="32" height="1"/>
  <rect x="0" y="14" width="24" height="1"/>
  <rect x="25" y="14" width="7" height="1"/>
  <rect x="0" y="15" width="14" height="1"/>
  <rect x="17" y="15" width="4" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="14" height="1"/>
  <rect x="17" y="16" width="3" height="1"/>
  <rect x="28" y="16" width="4" height="1"/>
  <rect x="0" y="17" width="14" height="1"/>
  <rect x="17" y="17" width="3" height="1"/>
  <rect x="23" y="17" width="2" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="0" y="18" width="14" height="1"/>
  <rect x="17" y="18" width="3" height="1"/>
  <rect x="23" y="18" width="9" height="1"/>
  <rect x="0" y="19" width="14" height="1"/>
  <rect x="17" y="19" width="3" height="1"/>
  <rect x="23" y="19" width="9" height="1"/>
  <rect x="0" y="20" width="14" height="1"/>
  <rect x="17" y="20" width="3" height="1"/>
  <rect x="25" y="20" width="7" height="1"/>
  <rect x="0" y="21" width="14" height="1"/>
  <rect x="17" y="21" width="4" height="1"/>
  <rect x="27" y="21" width="5" height="1"/>
  <rect x="0" y="22" width="14" height="1"/>
  <rect x="17" y="22" width="6" height="1"/>
  <rect x="28" y="22" width="4" height="1"/>
  <rect x="0" y="23" width="14" height="1"/>
  <rect x="17" y="23" width="8" height="1"/>
  <rect x="29" y="23" width="3" height="1"/>
  <rect x="0" y="24" width="14" height="1"/>
  <rect x="17" y="24" width="9" height="1"/>
  <rect x="29" y="24" width="3" height="1"/>
  <rect x="0" y="25" width="14" height="1"/>
  <rect x="17" y="25" width="3" height="1"/>
  <rect x="22" y="25" width="4" height="1"/>
  <rect x="29" y="25" width="3" height="1"/>
  <rect x="0" y="26" width="9" height="1"/>
  <rect x="12" y="26" width="2" height="1"/>
  <rect x="17" y="26" width="2" height="1"/>
  <rect x="23" y="26" width="3" height="1"/>
  <rect x="29" y="26" width="3" height="1"/>
  <rect x="0" y="27" width="9" height="1"/>
  <rect x="17" y="27" width="3" height="1"/>
  <rect x="29" y="27" width="3" height="1"/>
  <rect x="0" y="28" width="10" height="1"/>
  <rect x="16" y="28" width="5" height="1"/>
  <rect x="28" y="28" width="4" height="1"/>
  <rect x="0" y="29" width="12" height="1"/>
  <rect x="14" y="29" width="18" height="1"/>
  <rect x="0" y="30" width="32" height="1"/>
  <rect x="0" y="31" width="32" height="1"/>
  </svg>
);

JavaScript.displayName = "JavaScript";
