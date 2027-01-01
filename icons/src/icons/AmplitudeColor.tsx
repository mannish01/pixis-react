import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AmplitudeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1" fill="#10069F"/>
  <rect x="8" y="1" width="16" height="1" fill="#10069F"/>
  <rect x="6" y="2" width="20" height="1" fill="#10069F"/>
  <rect x="5" y="3" width="22" height="1" fill="#10069F"/>
  <rect x="4" y="4" width="24" height="1" fill="#10069F"/>
  <rect x="3" y="5" width="26" height="1" fill="#10069F"/>
  <rect x="2" y="6" width="10" height="1" fill="#10069F"/>
  <rect x="15" y="6" width="15" height="1" fill="#10069F"/>
  <rect x="2" y="7" width="13" height="1" fill="#10069F"/>
  <rect x="16" y="7" width="14" height="1" fill="#10069F"/>
  <rect x="1" y="8" width="10" height="1" fill="#10069F"/>
  <rect x="12" y="8" width="3" height="1" fill="#10069F"/>
  <rect x="16" y="8" width="15" height="1" fill="#10069F"/>
  <rect x="1" y="9" width="15" height="1" fill="#10069F"/>
  <rect x="17" y="9" width="14" height="1" fill="#10069F"/>
  <rect x="0" y="10" width="10" height="1" fill="#10069F"/>
  <rect x="11" y="10" width="5" height="1" fill="#10069F"/>
  <rect x="17" y="10" width="15" height="1" fill="#10069F"/>
  <rect x="0" y="11" width="10" height="1" fill="#10069F"/>
  <rect x="11" y="11" width="5" height="1" fill="#10069F"/>
  <rect x="17" y="11" width="15" height="1" fill="#10069F"/>
  <rect x="0" y="12" width="10" height="1" fill="#10069F"/>
  <rect x="10" y="12" width="1" height="1" fill="#11069F"/>
  <rect x="11" y="12" width="6" height="1" fill="#10069F"/>
  <rect x="18" y="12" width="14" height="1" fill="#10069F"/>
  <rect x="0" y="13" width="9" height="1" fill="#10069F"/>
  <rect x="10" y="13" width="7" height="1" fill="#10069F"/>
  <rect x="18" y="13" width="14" height="1" fill="#10069F"/>
  <rect x="0" y="14" width="9" height="1" fill="#10069F"/>
  <rect x="10" y="14" width="7" height="1" fill="#10069F"/>
  <rect x="18" y="14" width="14" height="1" fill="#10069F"/>
  <rect x="0" y="15" width="5" height="1" fill="#10069F"/>
  <rect x="27" y="15" width="5" height="1" fill="#10069F"/>
  <rect x="0" y="16" width="18" height="1" fill="#10069F"/>
  <rect x="19" y="16" width="13" height="1" fill="#10069F"/>
  <rect x="0" y="17" width="8" height="1" fill="#10069F"/>
  <rect x="9" y="17" width="9" height="1" fill="#10069F"/>
  <rect x="19" y="17" width="13" height="1" fill="#10069F"/>
  <rect x="0" y="18" width="8" height="1" fill="#10069F"/>
  <rect x="9" y="18" width="9" height="1" fill="#10069F"/>
  <rect x="19" y="18" width="13" height="1" fill="#10069F"/>
  <rect x="0" y="19" width="8" height="1" fill="#10069F"/>
  <rect x="9" y="19" width="9" height="1" fill="#10069F"/>
  <rect x="18" y="19" width="1" height="1" fill="#11069F"/>
  <rect x="20" y="19" width="12" height="1" fill="#10069F"/>
  <rect x="0" y="20" width="19" height="1" fill="#10069F"/>
  <rect x="20" y="20" width="12" height="1" fill="#10069F"/>
  <rect x="0" y="21" width="19" height="1" fill="#10069F"/>
  <rect x="20" y="21" width="12" height="1" fill="#10069F"/>
  <rect x="1" y="22" width="30" height="1" fill="#10069F"/>
  <rect x="1" y="23" width="19" height="1" fill="#10069F"/>
  <rect x="21" y="23" width="10" height="1" fill="#10069F"/>
  <rect x="2" y="24" width="19" height="1" fill="#10069F"/>
  <rect x="23" y="24" width="7" height="1" fill="#10069F"/>
  <rect x="2" y="25" width="28" height="1" fill="#10069F"/>
  <rect x="3" y="26" width="26" height="1" fill="#10069F"/>
  <rect x="4" y="27" width="24" height="1" fill="#10069F"/>
  <rect x="5" y="28" width="22" height="1" fill="#10069F"/>
  <rect x="6" y="29" width="20" height="1" fill="#10069F"/>
  <rect x="8" y="30" width="16" height="1" fill="#10069F"/>
  <rect x="10" y="31" width="12" height="1" fill="#10069F"/>
  </svg>
);

AmplitudeColor.displayName = "AmplitudeColor";
