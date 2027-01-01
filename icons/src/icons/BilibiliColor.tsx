import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BilibiliColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="1" width="2" height="1" fill="#FF6699"/>
  <rect x="23" y="1" width="2" height="1" fill="#FF6699"/>
  <rect x="6" y="2" width="4" height="1" fill="#FF6699"/>
  <rect x="22" y="2" width="4" height="1" fill="#FF6699"/>
  <rect x="6" y="3" width="5" height="1" fill="#FF6699"/>
  <rect x="21" y="3" width="5" height="1" fill="#FF6699"/>
  <rect x="6" y="4" width="6" height="1" fill="#FF6699"/>
  <rect x="20" y="4" width="6" height="1" fill="#FF6699"/>
  <rect x="6" y="5" width="7" height="1" fill="#FF6699"/>
  <rect x="19" y="5" width="6" height="1" fill="#FF6699"/>
  <rect x="3" y="6" width="1" height="1" fill="#FF659A"/>
  <rect x="4" y="6" width="25" height="1" fill="#FF6699"/>
  <rect x="2" y="7" width="28" height="1" fill="#FF6699"/>
  <rect x="1" y="8" width="30" height="1" fill="#FF6699"/>
  <rect x="0" y="9" width="32" height="1" fill="#FF6699"/>
  <rect x="0" y="10" width="6" height="1" fill="#FF6699"/>
  <rect x="26" y="10" width="6" height="1" fill="#FF6699"/>
  <rect x="0" y="11" width="5" height="1" fill="#FF6699"/>
  <rect x="27" y="11" width="5" height="1" fill="#FF6699"/>
  <rect x="0" y="12" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="12" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="13" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="13" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="14" width="4" height="1" fill="#FF6699"/>
  <rect x="9" y="14" width="3" height="1" fill="#FF6699"/>
  <rect x="20" y="14" width="3" height="1" fill="#FF6699"/>
  <rect x="28" y="14" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="15" width="4" height="1" fill="#FF6699"/>
  <rect x="9" y="15" width="4" height="1" fill="#FF6699"/>
  <rect x="19" y="15" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="15" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="16" width="4" height="1" fill="#FF6699"/>
  <rect x="8" y="16" width="5" height="1" fill="#FF6699"/>
  <rect x="19" y="16" width="5" height="1" fill="#FF6699"/>
  <rect x="28" y="16" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="17" width="4" height="1" fill="#FF6699"/>
  <rect x="8" y="17" width="5" height="1" fill="#FF6699"/>
  <rect x="19" y="17" width="5" height="1" fill="#FF6699"/>
  <rect x="28" y="17" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="18" width="4" height="1" fill="#FF6699"/>
  <rect x="8" y="18" width="5" height="1" fill="#FF6699"/>
  <rect x="19" y="18" width="5" height="1" fill="#FF6699"/>
  <rect x="28" y="18" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="19" width="4" height="1" fill="#FF6699"/>
  <rect x="9" y="19" width="4" height="1" fill="#FF6699"/>
  <rect x="19" y="19" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="19" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="20" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="20" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="21" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="21" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="22" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="22" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="23" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="23" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="24" width="4" height="1" fill="#FF6699"/>
  <rect x="28" y="24" width="4" height="1" fill="#FF6699"/>
  <rect x="0" y="25" width="5" height="1" fill="#FF6699"/>
  <rect x="27" y="25" width="5" height="1" fill="#FF6699"/>
  <rect x="0" y="26" width="32" height="1" fill="#FF6699"/>
  <rect x="1" y="27" width="30" height="1" fill="#FF6699"/>
  <rect x="1" y="28" width="30" height="1" fill="#FF6699"/>
  <rect x="3" y="29" width="26" height="1" fill="#FF6699"/>
  <rect x="5" y="30" width="22" height="1" fill="#FF6699"/>
  </svg>
);

BilibiliColor.displayName = "BilibiliColor";
