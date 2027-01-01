import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MavenColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="11" width="3" height="1" fill="#000000"/>
  <rect x="6" y="11" width="4" height="1" fill="#000000"/>
  <rect x="1" y="12" width="3" height="1" fill="#000000"/>
  <rect x="6" y="12" width="4" height="1" fill="#000000"/>
  <rect x="0" y="13" width="4" height="1" fill="#000000"/>
  <rect x="5" y="13" width="10" height="1" fill="#000000"/>
  <rect x="15" y="13" width="2" height="1" fill="#F69923"/>
  <rect x="19" y="13" width="2" height="1" fill="#F69923"/>
  <rect x="22" y="13" width="4" height="1" fill="#000000"/>
  <rect x="27" y="13" width="5" height="1" fill="#000000"/>
  <rect x="0" y="14" width="15" height="1" fill="#000000"/>
  <rect x="15" y="14" width="2" height="1" fill="#E97826"/>
  <rect x="18" y="14" width="1" height="1" fill="#E56D28"/>
  <rect x="19" y="14" width="1" height="1" fill="#E66E28"/>
  <rect x="20" y="14" width="1" height="1" fill="#E1602A"/>
  <rect x="21" y="14" width="5" height="1" fill="#000000"/>
  <rect x="27" y="14" width="5" height="1" fill="#000000"/>
  <rect x="0" y="15" width="15" height="1" fill="#000000"/>
  <rect x="15" y="15" width="1" height="1" fill="#E97826"/>
  <rect x="16" y="15" width="2" height="1" fill="#CC2335"/>
  <rect x="18" y="15" width="1" height="1" fill="#CB2236"/>
  <rect x="19" y="15" width="2" height="1" fill="#E15F2A"/>
  <rect x="21" y="15" width="8" height="1" fill="#000000"/>
  <rect x="30" y="15" width="2" height="1" fill="#000000"/>
  <rect x="0" y="16" width="15" height="1" fill="#000000"/>
  <rect x="15" y="16" width="1" height="1" fill="#CC2235"/>
  <rect x="16" y="16" width="1" height="1" fill="#CC2335"/>
  <rect x="17" y="16" width="1" height="1" fill="#CB2236"/>
  <rect x="18" y="16" width="2" height="1" fill="#CA2137"/>
  <rect x="20" y="16" width="9" height="1" fill="#000000"/>
  <rect x="30" y="16" width="2" height="1" fill="#000000"/>
  <rect x="0" y="17" width="2" height="1" fill="#000000"/>
  <rect x="3" y="17" width="8" height="1" fill="#000000"/>
  <rect x="12" y="17" width="3" height="1" fill="#000000"/>
  <rect x="15" y="17" width="2" height="1" fill="#CC2236"/>
  <rect x="17" y="17" width="1" height="1" fill="#CB2136"/>
  <rect x="18" y="17" width="1" height="1" fill="#CA2037"/>
  <rect x="19" y="17" width="1" height="1" fill="#CA2137"/>
  <rect x="20" y="17" width="9" height="1" fill="#000000"/>
  <rect x="30" y="17" width="2" height="1" fill="#000000"/>
  <rect x="0" y="18" width="2" height="1" fill="#000000"/>
  <rect x="3" y="18" width="12" height="1" fill="#000000"/>
  <rect x="16" y="18" width="1" height="1" fill="#832778"/>
  <rect x="17" y="18" width="1" height="1" fill="#852676"/>
  <rect x="18" y="18" width="1" height="1" fill="#862676"/>
  <rect x="20" y="18" width="8" height="1" fill="#000000"/>
  <rect x="29" y="18" width="3" height="1" fill="#000000"/>
  <rect x="0" y="19" width="2" height="1" fill="#000000"/>
  <rect x="3" y="19" width="1" height="1" fill="#000000"/>
  <rect x="9" y="19" width="5" height="1" fill="#000000"/>
  <rect x="16" y="19" width="1" height="1" fill="#872675"/>
  <rect x="17" y="19" width="1" height="1" fill="#832778"/>
  <rect x="21" y="19" width="3" height="1" fill="#000000"/>
  <rect x="26" y="19" width="2" height="1" fill="#000000"/>
  <rect x="30" y="19" width="1" height="1" fill="#000000"/>
  <rect x="16" y="20" width="1" height="1" fill="#872675"/>
  <rect x="17" y="20" width="1" height="1" fill="#832778"/>
  </svg>
);

MavenColor.displayName = "MavenColor";
