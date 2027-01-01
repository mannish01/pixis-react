import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GitboardColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="9" height="1" fill="#3E3A39"/>
  <rect x="20" y="0" width="1" height="1" fill="#3D3A3A"/>
  <rect x="9" y="1" width="14" height="1" fill="#3E3A39"/>
  <rect x="7" y="2" width="6" height="1" fill="#3E3A39"/>
  <rect x="19" y="2" width="6" height="1" fill="#3E3A39"/>
  <rect x="5" y="3" width="5" height="1" fill="#3E3A39"/>
  <rect x="22" y="3" width="5" height="1" fill="#3E3A39"/>
  <rect x="4" y="4" width="4" height="1" fill="#3E3A39"/>
  <rect x="14" y="4" width="4" height="1" fill="#3E3A39"/>
  <rect x="24" y="4" width="4" height="1" fill="#3E3A39"/>
  <rect x="3" y="5" width="4" height="1" fill="#3E3A39"/>
  <rect x="11" y="5" width="10" height="1" fill="#3E3A39"/>
  <rect x="25" y="5" width="4" height="1" fill="#3E3A39"/>
  <rect x="2" y="6" width="4" height="1" fill="#3E3A39"/>
  <rect x="9" y="6" width="14" height="1" fill="#3E3A39"/>
  <rect x="26" y="6" width="3" height="1" fill="#3E3A39"/>
  <rect x="2" y="7" width="3" height="1" fill="#3E3A39"/>
  <rect x="8" y="7" width="4" height="1" fill="#3E3A39"/>
  <rect x="20" y="7" width="4" height="1" fill="#3E3A39"/>
  <rect x="27" y="7" width="3" height="1" fill="#3E3A39"/>
  <rect x="1" y="8" width="3" height="1" fill="#3E3A39"/>
  <rect x="7" y="8" width="3" height="1" fill="#3E3A39"/>
  <rect x="22" y="8" width="3" height="1" fill="#3E3A39"/>
  <rect x="28" y="8" width="3" height="1" fill="#3E3A39"/>
  <rect x="1" y="9" width="2" height="1" fill="#3E3A39"/>
  <rect x="6" y="9" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="9" width="2" height="1" fill="#3E3A39"/>
  <rect x="23" y="9" width="3" height="1" fill="#3E3A39"/>
  <rect x="29" y="9" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="10" width="3" height="1" fill="#3E3A39"/>
  <rect x="5" y="10" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="10" width="2" height="1" fill="#3E3A39"/>
  <rect x="24" y="10" width="2" height="1" fill="#3E3A39"/>
  <rect x="29" y="10" width="3" height="1" fill="#3E3A39"/>
  <rect x="0" y="11" width="3" height="1" fill="#3E3A39"/>
  <rect x="5" y="11" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="11" width="2" height="1" fill="#3E3A39"/>
  <rect x="29" y="11" width="3" height="1" fill="#3E3A39"/>
  <rect x="0" y="12" width="2" height="1" fill="#3E3A39"/>
  <rect x="5" y="12" width="2" height="1" fill="#3E3A39"/>
  <rect x="15" y="12" width="2" height="1" fill="#3E3A39"/>
  <rect x="30" y="12" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="13" width="2" height="1" fill="#3E3A39"/>
  <rect x="4" y="13" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="13" width="2" height="1" fill="#3E3A39"/>
  <rect x="30" y="13" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="14" width="2" height="1" fill="#3E3A39"/>
  <rect x="4" y="14" width="2" height="1" fill="#3E3A39"/>
  <rect x="15" y="14" width="2" height="1" fill="#3E3A39"/>
  <rect x="30" y="14" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="15" width="2" height="1" fill="#3E3A39"/>
  <rect x="4" y="15" width="2" height="1" fill="#3E3A39"/>
  <rect x="15" y="15" width="2" height="1" fill="#3E3A39"/>
  <rect x="30" y="15" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="16" width="2" height="1" fill="#3E3A39"/>
  <rect x="4" y="16" width="2" height="1" fill="#3E3A39"/>
  <rect x="15" y="16" width="13" height="1" fill="#3E3A39"/>
  <rect x="30" y="16" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="17" width="2" height="1" fill="#3E3A39"/>
  <rect x="4" y="17" width="2" height="1" fill="#3E3A39"/>
  <rect x="15" y="17" width="13" height="1" fill="#3E3A39"/>
  <rect x="30" y="17" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="18" width="2" height="1" fill="#3E3A39"/>
  <rect x="4" y="18" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="18" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="18" width="9" height="1" fill="#F39800"/>
  <rect x="26" y="18" width="2" height="1" fill="#3E3A39"/>
  <rect x="30" y="18" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="19" width="2" height="1" fill="#3E3A39"/>
  <rect x="5" y="19" width="2" height="1" fill="#3E3A39"/>
  <rect x="15" y="19" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="19" width="9" height="1" fill="#F39800"/>
  <rect x="26" y="19" width="2" height="1" fill="#3E3A39"/>
  <rect x="30" y="19" width="2" height="1" fill="#3E3A39"/>
  <rect x="0" y="20" width="3" height="1" fill="#3E3A39"/>
  <rect x="5" y="20" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="20" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="20" width="8" height="1" fill="#F39800"/>
  <rect x="25" y="20" width="2" height="1" fill="#3E3A39"/>
  <rect x="29" y="20" width="3" height="1" fill="#3E3A39"/>
  <rect x="0" y="21" width="3" height="1" fill="#3E3A39"/>
  <rect x="5" y="21" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="21" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="21" width="8" height="1" fill="#F39800"/>
  <rect x="25" y="21" width="2" height="1" fill="#3E3A39"/>
  <rect x="29" y="21" width="3" height="1" fill="#3E3A39"/>
  <rect x="1" y="22" width="2" height="1" fill="#3E3A39"/>
  <rect x="3" y="22" width="1" height="1" fill="#3E3A38"/>
  <rect x="6" y="22" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="22" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="22" width="7" height="1" fill="#F39800"/>
  <rect x="24" y="22" width="2" height="1" fill="#3E3A39"/>
  <rect x="29" y="22" width="2" height="1" fill="#3E3A39"/>
  <rect x="1" y="23" width="3" height="1" fill="#3E3A39"/>
  <rect x="7" y="23" width="3" height="1" fill="#3E3A39"/>
  <rect x="15" y="23" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="23" width="6" height="1" fill="#F39800"/>
  <rect x="23" y="23" width="2" height="1" fill="#3E3A39"/>
  <rect x="28" y="23" width="3" height="1" fill="#3E3A39"/>
  <rect x="2" y="24" width="3" height="1" fill="#3E3A39"/>
  <rect x="8" y="24" width="4" height="1" fill="#3E3A39"/>
  <rect x="15" y="24" width="2" height="1" fill="#3E3A39"/>
  <rect x="17" y="24" width="4" height="1" fill="#F39800"/>
  <rect x="21" y="24" width="3" height="1" fill="#3E3A39"/>
  <rect x="27" y="24" width="3" height="1" fill="#3E3A39"/>
  <rect x="3" y="25" width="3" height="1" fill="#3E3A39"/>
  <rect x="9" y="25" width="8" height="1" fill="#3E3A39"/>
  <rect x="17" y="25" width="2" height="1" fill="#F39800"/>
  <rect x="19" y="25" width="4" height="1" fill="#3E3A39"/>
  <rect x="26" y="25" width="4" height="1" fill="#3E3A39"/>
  <rect x="3" y="26" width="4" height="1" fill="#3E3A39"/>
  <rect x="11" y="26" width="10" height="1" fill="#3E3A39"/>
  <rect x="25" y="26" width="4" height="1" fill="#3E3A39"/>
  <rect x="4" y="27" width="4" height="1" fill="#3E3A39"/>
  <rect x="14" y="27" width="4" height="1" fill="#3E3A39"/>
  <rect x="24" y="27" width="4" height="1" fill="#3E3A39"/>
  <rect x="5" y="28" width="5" height="1" fill="#3E3A39"/>
  <rect x="22" y="28" width="5" height="1" fill="#3E3A39"/>
  <rect x="7" y="29" width="6" height="1" fill="#3E3A39"/>
  <rect x="19" y="29" width="6" height="1" fill="#3E3A39"/>
  <rect x="9" y="30" width="14" height="1" fill="#3E3A39"/>
  <rect x="11" y="31" width="10" height="1" fill="#3E3A39"/>
  </svg>
);

GitboardColor.displayName = "GitboardColor";
