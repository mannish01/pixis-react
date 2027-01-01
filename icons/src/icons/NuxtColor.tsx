import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NuxtColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="5" width="4" height="1" fill="#00DC82"/>
  <rect x="10" y="6" width="5" height="1" fill="#00DC82"/>
  <rect x="9" y="7" width="6" height="1" fill="#00DC82"/>
  <rect x="8" y="8" width="8" height="1" fill="#00DC82"/>
  <rect x="21" y="8" width="2" height="1" fill="#00DC82"/>
  <rect x="8" y="9" width="8" height="1" fill="#00DC82"/>
  <rect x="19" y="9" width="5" height="1" fill="#00DC82"/>
  <rect x="7" y="10" width="10" height="1" fill="#00DC82"/>
  <rect x="19" y="10" width="6" height="1" fill="#00DC82"/>
  <rect x="7" y="11" width="18" height="1" fill="#00DC82"/>
  <rect x="6" y="12" width="5" height="1" fill="#00DC82"/>
  <rect x="13" y="12" width="13" height="1" fill="#00DC82"/>
  <rect x="5" y="13" width="6" height="1" fill="#00DC82"/>
  <rect x="13" y="13" width="14" height="1" fill="#00DC82"/>
  <rect x="5" y="14" width="5" height="1" fill="#00DC82"/>
  <rect x="14" y="14" width="13" height="1" fill="#00DC82"/>
  <rect x="4" y="15" width="6" height="1" fill="#00DC82"/>
  <rect x="15" y="15" width="6" height="1" fill="#00DC82"/>
  <rect x="22" y="15" width="6" height="1" fill="#00DC82"/>
  <rect x="4" y="16" width="5" height="1" fill="#00DC82"/>
  <rect x="15" y="16" width="6" height="1" fill="#00DC82"/>
  <rect x="23" y="16" width="5" height="1" fill="#00DC82"/>
  <rect x="3" y="17" width="5" height="1" fill="#00DC82"/>
  <rect x="15" y="17" width="5" height="1" fill="#00DC82"/>
  <rect x="24" y="17" width="5" height="1" fill="#00DC82"/>
  <rect x="2" y="18" width="6" height="1" fill="#00DC82"/>
  <rect x="14" y="18" width="6" height="1" fill="#00DC82"/>
  <rect x="24" y="18" width="6" height="1" fill="#00DC82"/>
  <rect x="2" y="19" width="5" height="1" fill="#00DC82"/>
  <rect x="13" y="19" width="6" height="1" fill="#00DC82"/>
  <rect x="25" y="19" width="5" height="1" fill="#00DC82"/>
  <rect x="1" y="20" width="6" height="1" fill="#00DC82"/>
  <rect x="13" y="20" width="5" height="1" fill="#00DC82"/>
  <rect x="25" y="20" width="6" height="1" fill="#00DC82"/>
  <rect x="1" y="21" width="5" height="1" fill="#00DC82"/>
  <rect x="12" y="21" width="6" height="1" fill="#00DC82"/>
  <rect x="26" y="21" width="5" height="1" fill="#00DC82"/>
  <rect x="0" y="22" width="5" height="1" fill="#00DC82"/>
  <rect x="10" y="22" width="1" height="1" fill="#00DB83"/>
  <rect x="11" y="22" width="6" height="1" fill="#00DC82"/>
  <rect x="27" y="22" width="5" height="1" fill="#00DC82"/>
  <rect x="0" y="23" width="17" height="1" fill="#00DC82"/>
  <rect x="19" y="23" width="13" height="1" fill="#00DC82"/>
  <rect x="0" y="24" width="16" height="1" fill="#00DC82"/>
  <rect x="18" y="24" width="14" height="1" fill="#00DC82"/>
  <rect x="0" y="25" width="15" height="1" fill="#00DC82"/>
  <rect x="18" y="25" width="14" height="1" fill="#00DC82"/>
  <rect x="0" y="26" width="13" height="1" fill="#00DC82"/>
  <rect x="17" y="26" width="1" height="1" fill="#00DD81"/>
  <rect x="18" y="26" width="14" height="1" fill="#00DC82"/>
  </svg>
);

NuxtColor.displayName = "NuxtColor";
