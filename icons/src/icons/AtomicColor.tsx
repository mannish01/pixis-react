import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AtomicColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="1" width="5" height="1" fill="#FF3C5A"/>
  <rect x="12" y="2" width="8" height="1" fill="#FF3C5A"/>
  <rect x="12" y="3" width="8" height="1" fill="#FF3C5A"/>
  <rect x="11" y="4" width="10" height="1" fill="#FF3C5A"/>
  <rect x="10" y="5" width="11" height="1" fill="#FF3C5A"/>
  <rect x="10" y="6" width="11" height="1" fill="#FF3C5A"/>
  <rect x="9" y="7" width="12" height="1" fill="#FF3C5A"/>
  <rect x="9" y="8" width="11" height="1" fill="#FF3C5A"/>
  <rect x="22" y="8" width="1" height="1" fill="#FFC5CE"/>
  <rect x="8" y="9" width="12" height="1" fill="#FF3C5A"/>
  <rect x="21" y="9" width="3" height="1" fill="#FFC5CE"/>
  <rect x="8" y="10" width="11" height="1" fill="#FF3C5A"/>
  <rect x="21" y="10" width="3" height="1" fill="#FFC5CE"/>
  <rect x="7" y="11" width="12" height="1" fill="#FF3C5A"/>
  <rect x="20" y="11" width="5" height="1" fill="#FFC5CE"/>
  <rect x="6" y="12" width="12" height="1" fill="#FF3C5A"/>
  <rect x="19" y="12" width="7" height="1" fill="#FFC5CE"/>
  <rect x="6" y="13" width="11" height="1" fill="#FF3C5A"/>
  <rect x="19" y="13" width="7" height="1" fill="#FFC5CE"/>
  <rect x="5" y="14" width="12" height="1" fill="#FF3C5A"/>
  <rect x="18" y="14" width="9" height="1" fill="#FFC5CE"/>
  <rect x="5" y="15" width="11" height="1" fill="#FF3C5A"/>
  <rect x="18" y="15" width="9" height="1" fill="#FFC5CE"/>
  <rect x="4" y="16" width="12" height="1" fill="#FF3C5A"/>
  <rect x="18" y="16" width="10" height="1" fill="#FFC5CE"/>
  <rect x="4" y="17" width="11" height="1" fill="#FF3C5A"/>
  <rect x="18" y="17" width="10" height="1" fill="#FFC5CE"/>
  <rect x="3" y="18" width="11" height="1" fill="#FF3C5A"/>
  <rect x="18" y="18" width="11" height="1" fill="#FFC5CE"/>
  <rect x="3" y="19" width="9" height="1" fill="#FF3C5A"/>
  <rect x="18" y="19" width="12" height="1" fill="#FFC5CE"/>
  <rect x="19" y="20" width="11" height="1" fill="#FFC5CE"/>
  <rect x="2" y="21" width="15" height="1" fill="#1E6EFA"/>
  <rect x="19" y="21" width="12" height="1" fill="#FFC5CE"/>
  <rect x="1" y="22" width="17" height="1" fill="#1E6EFA"/>
  <rect x="20" y="22" width="11" height="1" fill="#FFC5CE"/>
  <rect x="0" y="23" width="19" height="1" fill="#1E6EFA"/>
  <rect x="20" y="23" width="12" height="1" fill="#FFC5CE"/>
  <rect x="0" y="24" width="20" height="1" fill="#1E6EFA"/>
  <rect x="21" y="24" width="11" height="1" fill="#FFC5CE"/>
  <rect x="0" y="25" width="20" height="1" fill="#1E6EFA"/>
  <rect x="21" y="25" width="11" height="1" fill="#FFC5CE"/>
  <rect x="0" y="26" width="21" height="1" fill="#1E6EFA"/>
  <rect x="22" y="26" width="10" height="1" fill="#FFC5CE"/>
  <rect x="0" y="27" width="21" height="1" fill="#1E6EFA"/>
  <rect x="23" y="27" width="9" height="1" fill="#FFC5CE"/>
  <rect x="0" y="28" width="22" height="1" fill="#1E6EFA"/>
  <rect x="23" y="28" width="9" height="1" fill="#FFC5CE"/>
  <rect x="1" y="29" width="21" height="1" fill="#1E6EFA"/>
  <rect x="24" y="29" width="7" height="1" fill="#FFC5CE"/>
  <rect x="2" y="30" width="21" height="1" fill="#1E6EFA"/>
  <rect x="25" y="30" width="5" height="1" fill="#FFC5CE"/>
  </svg>
);

AtomicColor.displayName = "AtomicColor";
