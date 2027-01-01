import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MicrosoftAzure = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="1" width="12" height="1"/>
  <rect x="9" y="2" width="14" height="1"/>
  <rect x="9" y="3" width="14" height="1"/>
  <rect x="8" y="4" width="16" height="1"/>
  <rect x="8" y="5" width="16" height="1"/>
  <rect x="8" y="6" width="16" height="1"/>
  <rect x="7" y="7" width="18" height="1"/>
  <rect x="7" y="8" width="18" height="1"/>
  <rect x="7" y="9" width="18" height="1"/>
  <rect x="6" y="10" width="20" height="1"/>
  <rect x="6" y="11" width="20" height="1"/>
  <rect x="6" y="12" width="20" height="1"/>
  <rect x="5" y="13" width="22" height="1"/>
  <rect x="5" y="14" width="11" height="1"/>
  <rect x="17" y="14" width="10" height="1"/>
  <rect x="5" y="15" width="10" height="1"/>
  <rect x="17" y="15" width="10" height="1"/>
  <rect x="4" y="16" width="11" height="1"/>
  <rect x="17" y="16" width="11" height="1"/>
  <rect x="4" y="17" width="11" height="1"/>
  <rect x="18" y="17" width="10" height="1"/>
  <rect x="4" y="18" width="10" height="1"/>
  <rect x="18" y="18" width="10" height="1"/>
  <rect x="3" y="19" width="11" height="1"/>
  <rect x="18" y="19" width="11" height="1"/>
  <rect x="3" y="20" width="26" height="1"/>
  <rect x="3" y="21" width="26" height="1"/>
  <rect x="2" y="22" width="28" height="1"/>
  <rect x="2" y="23" width="28" height="1"/>
  <rect x="2" y="24" width="28" height="1"/>
  <rect x="1" y="25" width="11" height="1"/>
  <rect x="13" y="25" width="18" height="1"/>
  <rect x="1" y="26" width="10" height="1"/>
  <rect x="14" y="26" width="17" height="1"/>
  <rect x="1" y="27" width="10" height="1"/>
  <rect x="15" y="27" width="16" height="1"/>
  <rect x="0" y="28" width="11" height="1"/>
  <rect x="16" y="28" width="16" height="1"/>
  <rect x="0" y="29" width="10" height="1"/>
  <rect x="17" y="29" width="15" height="1"/>
  <rect x="0" y="30" width="10" height="1"/>
  <rect x="19" y="30" width="12" height="1"/>
  </svg>
);

MicrosoftAzure.displayName = "MicrosoftAzure";
