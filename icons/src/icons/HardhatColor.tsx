import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const HardhatColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="12" width="4" height="1" fill="#FFF04D"/>
  <rect x="2" y="13" width="1" height="1" fill="#F0D50C"/>
  <rect x="3" y="13" width="5" height="1" fill="#FFF04D"/>
  <rect x="22" y="13" width="2" height="1" fill="#151820"/>
  <rect x="1" y="14" width="2" height="1" fill="#F0D50C"/>
  <rect x="3" y="14" width="6" height="1" fill="#FFF04D"/>
  <rect x="12" y="14" width="1" height="1" fill="#15191F"/>
  <rect x="14" y="14" width="2" height="1" fill="#15191F"/>
  <rect x="22" y="14" width="3" height="1" fill="#15191F"/>
  <rect x="30" y="14" width="2" height="1" fill="#15191F"/>
  <rect x="0" y="15" width="2" height="1" fill="#F0D50C"/>
  <rect x="2" y="15" width="2" height="1" fill="#FFF04D"/>
  <rect x="4" y="15" width="1" height="1" fill="#0A0A0A"/>
  <rect x="5" y="15" width="1" height="1" fill="#6E6F70"/>
  <rect x="6" y="15" width="3" height="1" fill="#FFF04D"/>
  <rect x="12" y="15" width="20" height="1" fill="#15191F"/>
  <rect x="0" y="16" width="2" height="1" fill="#F0D50C"/>
  <rect x="2" y="16" width="7" height="1" fill="#FFF04D"/>
  <rect x="9" y="16" width="1" height="1" fill="#FFEA00"/>
  <rect x="12" y="16" width="13" height="1" fill="#15191F"/>
  <rect x="26" y="16" width="6" height="1" fill="#15191F"/>
  <rect x="0" y="17" width="2" height="1" fill="#F0D50C"/>
  <rect x="2" y="17" width="7" height="1" fill="#FFF04D"/>
  <rect x="9" y="17" width="1" height="1" fill="#FFEA00"/>
  <rect x="12" y="17" width="1" height="1" fill="#15191F"/>
  <rect x="14" y="17" width="11" height="1" fill="#15191F"/>
  <rect x="26" y="17" width="6" height="1" fill="#15191F"/>
  <rect x="0" y="18" width="1" height="1" fill="#FFF04D"/>
  <rect x="1" y="18" width="1" height="1" fill="#F0D50C"/>
  <rect x="2" y="18" width="5" height="1" fill="#FFF04D"/>
  <rect x="7" y="18" width="2" height="1" fill="#F0D50C"/>
  <rect x="9" y="18" width="1" height="1" fill="#FFF04D"/>
  <rect x="0" y="19" width="9" height="1" fill="#F0D50C"/>
  </svg>
);

HardhatColor.displayName = "HardhatColor";
