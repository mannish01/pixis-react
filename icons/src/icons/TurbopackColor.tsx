import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const TurbopackColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1" fill="#0096FF"/>
  <rect x="12" y="1" width="8" height="1" fill="#0096FF"/>
  <rect x="10" y="2" width="12" height="1" fill="#0096FF"/>
  <rect x="9" y="3" width="14" height="1" fill="#0096FF"/>
  <rect x="7" y="4" width="18" height="1" fill="#0096FF"/>
  <rect x="7" y="5" width="8" height="1" fill="#0096FF"/>
  <rect x="15" y="5" width="2" height="1" fill="#000000"/>
  <rect x="17" y="5" width="10" height="1" fill="#0096FF"/>
  <rect x="3" y="6" width="3" height="1" fill="#0096FF"/>
  <rect x="7" y="6" width="6" height="1" fill="#0096FF"/>
  <rect x="14" y="6" width="4" height="1" fill="#000000"/>
  <rect x="19" y="6" width="10" height="1" fill="#0096FF"/>
  <rect x="2" y="7" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="7" width="4" height="1" fill="#0096FF"/>
  <rect x="12" y="7" width="8" height="1" fill="#000000"/>
  <rect x="21" y="7" width="9" height="1" fill="#0096FF"/>
  <rect x="2" y="8" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="8" width="2" height="1" fill="#0096FF"/>
  <rect x="9" y="8" width="1" height="1" fill="#0095FF"/>
  <rect x="10" y="8" width="12" height="1" fill="#000000"/>
  <rect x="23" y="8" width="7" height="1" fill="#0096FF"/>
  <rect x="2" y="9" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="9" width="1" height="1" fill="#0096FF"/>
  <rect x="8" y="9" width="16" height="1" fill="#000000"/>
  <rect x="24" y="9" width="6" height="1" fill="#0096FF"/>
  <rect x="2" y="10" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="10" width="18" height="1" fill="#000000"/>
  <rect x="26" y="10" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="11" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="11" width="18" height="1" fill="#000000"/>
  <rect x="26" y="11" width="1" height="1" fill="#0096FF"/>
  <rect x="28" y="11" width="2" height="1" fill="#0096FF"/>
  <rect x="2" y="12" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="12" width="17" height="1" fill="#000000"/>
  <rect x="26" y="12" width="3" height="1" fill="#0096FF"/>
  <rect x="2" y="13" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="13" width="4" height="1" fill="#000000"/>
  <rect x="12" y="13" width="10" height="1" fill="#000000"/>
  <rect x="26" y="13" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="14" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="14" width="6" height="1" fill="#000000"/>
  <rect x="14" y="14" width="6" height="1" fill="#000000"/>
  <rect x="26" y="14" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="15" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="15" width="11" height="1" fill="#000000"/>
  <rect x="26" y="15" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="16" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="16" width="9" height="1" fill="#000000"/>
  <rect x="26" y="16" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="17" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="17" width="9" height="1" fill="#000000"/>
  <rect x="26" y="17" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="18" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="18" width="9" height="1" fill="#000000"/>
  <rect x="26" y="18" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="19" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="19" width="9" height="1" fill="#000000"/>
  <rect x="26" y="19" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="20" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="20" width="9" height="1" fill="#000000"/>
  <rect x="26" y="20" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="21" width="4" height="1" fill="#0096FF"/>
  <rect x="7" y="21" width="9" height="1" fill="#000000"/>
  <rect x="26" y="21" width="4" height="1" fill="#0096FF"/>
  <rect x="2" y="22" width="6" height="1" fill="#0096FF"/>
  <rect x="8" y="22" width="8" height="1" fill="#000000"/>
  <rect x="24" y="22" width="6" height="1" fill="#0096FF"/>
  <rect x="2" y="23" width="7" height="1" fill="#0096FF"/>
  <rect x="10" y="23" width="6" height="1" fill="#000000"/>
  <rect x="23" y="23" width="7" height="1" fill="#0096FF"/>
  <rect x="2" y="24" width="9" height="1" fill="#0096FF"/>
  <rect x="12" y="24" width="4" height="1" fill="#000000"/>
  <rect x="21" y="24" width="9" height="1" fill="#0096FF"/>
  <rect x="3" y="25" width="10" height="1" fill="#0096FF"/>
  <rect x="14" y="25" width="2" height="1" fill="#000000"/>
  <rect x="19" y="25" width="10" height="1" fill="#0096FF"/>
  <rect x="5" y="26" width="10" height="1" fill="#0096FF"/>
  <rect x="15" y="26" width="1" height="1" fill="#000000"/>
  <rect x="17" y="26" width="10" height="1" fill="#0096FF"/>
  <rect x="7" y="27" width="8" height="1" fill="#0096FF"/>
  <rect x="16" y="27" width="9" height="1" fill="#0096FF"/>
  <rect x="9" y="28" width="4" height="1" fill="#0096FF"/>
  <rect x="14" y="28" width="9" height="1" fill="#0096FF"/>
  <rect x="10" y="29" width="12" height="1" fill="#0096FF"/>
  <rect x="12" y="30" width="8" height="1" fill="#0096FF"/>
  <rect x="14" y="31" width="4" height="1" fill="#0096FF"/>
  </svg>
);

TurbopackColor.displayName = "TurbopackColor";
