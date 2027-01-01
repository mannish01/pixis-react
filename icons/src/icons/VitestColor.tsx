import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const VitestColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="17" y="1" width="2" height="1" fill="#FCC72B"/>
  <rect x="16" y="2" width="3" height="1" fill="#FCC72B"/>
  <rect x="16" y="3" width="3" height="1" fill="#FCC72B"/>
  <rect x="15" y="4" width="4" height="1" fill="#FCC72B"/>
  <rect x="14" y="5" width="5" height="1" fill="#FCC72B"/>
  <rect x="14" y="6" width="5" height="1" fill="#FCC72B"/>
  <rect x="13" y="7" width="6" height="1" fill="#FCC72B"/>
  <rect x="12" y="8" width="11" height="1" fill="#FCC72B"/>
  <rect x="12" y="9" width="13" height="1" fill="#FCC72B"/>
  <rect x="11" y="10" width="14" height="1" fill="#FCC72B"/>
  <rect x="10" y="11" width="14" height="1" fill="#FCC72B"/>
  <rect x="10" y="12" width="13" height="1" fill="#FCC72B"/>
  <rect x="0" y="13" width="4" height="1" fill="#72991A"/>
  <rect x="10" y="13" width="13" height="1" fill="#FCC72B"/>
  <rect x="28" y="13" width="1" height="1" fill="#739B1B"/>
  <rect x="29" y="13" width="3" height="1" fill="#729B1B"/>
  <rect x="0" y="14" width="5" height="1" fill="#72991A"/>
  <rect x="11" y="14" width="11" height="1" fill="#FCC72B"/>
  <rect x="27" y="14" width="5" height="1" fill="#729B1B"/>
  <rect x="0" y="15" width="6" height="1" fill="#72991A"/>
  <rect x="15" y="15" width="6" height="1" fill="#FCC72B"/>
  <rect x="26" y="15" width="1" height="1" fill="#719B1B"/>
  <rect x="27" y="15" width="5" height="1" fill="#729B1B"/>
  <rect x="0" y="16" width="7" height="1" fill="#72991A"/>
  <rect x="15" y="16" width="5" height="1" fill="#FCC72B"/>
  <rect x="20" y="16" width="1" height="1" fill="#FCC82B"/>
  <rect x="25" y="16" width="1" height="1" fill="#729A1B"/>
  <rect x="26" y="16" width="6" height="1" fill="#729B1B"/>
  <rect x="1" y="17" width="7" height="1" fill="#72991A"/>
  <rect x="15" y="17" width="5" height="1" fill="#FCC72B"/>
  <rect x="24" y="17" width="7" height="1" fill="#729B1B"/>
  <rect x="2" y="18" width="7" height="1" fill="#72991A"/>
  <rect x="15" y="18" width="4" height="1" fill="#FCC72B"/>
  <rect x="23" y="18" width="1" height="1" fill="#719B1B"/>
  <rect x="24" y="18" width="6" height="1" fill="#729B1B"/>
  <rect x="3" y="19" width="7" height="1" fill="#72991A"/>
  <rect x="15" y="19" width="3" height="1" fill="#FCC72B"/>
  <rect x="22" y="19" width="7" height="1" fill="#729B1B"/>
  <rect x="4" y="20" width="4" height="1" fill="#72991A"/>
  <rect x="8" y="20" width="3" height="1" fill="#729A1A"/>
  <rect x="15" y="20" width="3" height="1" fill="#FCC72B"/>
  <rect x="21" y="20" width="3" height="1" fill="#729A1A"/>
  <rect x="24" y="20" width="4" height="1" fill="#729B1B"/>
  <rect x="5" y="21" width="2" height="1" fill="#72991A"/>
  <rect x="7" y="21" width="5" height="1" fill="#729A1A"/>
  <rect x="15" y="21" width="2" height="1" fill="#FCC72B"/>
  <rect x="20" y="21" width="1" height="1" fill="#729B1A"/>
  <rect x="21" y="21" width="4" height="1" fill="#729A1A"/>
  <rect x="25" y="21" width="2" height="1" fill="#729B1B"/>
  <rect x="6" y="22" width="1" height="1" fill="#72991A"/>
  <rect x="7" y="22" width="6" height="1" fill="#729A1A"/>
  <rect x="19" y="22" width="6" height="1" fill="#729A1A"/>
  <rect x="25" y="22" width="1" height="1" fill="#729B1B"/>
  <rect x="7" y="23" width="6" height="1" fill="#729A1A"/>
  <rect x="13" y="23" width="1" height="1" fill="#719A1B"/>
  <rect x="18" y="23" width="7" height="1" fill="#729A1A"/>
  <rect x="8" y="24" width="6" height="1" fill="#729A1A"/>
  <rect x="14" y="24" width="1" height="1" fill="#719B1B"/>
  <rect x="17" y="24" width="1" height="1" fill="#729C1A"/>
  <rect x="18" y="24" width="6" height="1" fill="#729A1A"/>
  <rect x="9" y="25" width="6" height="1" fill="#729A1A"/>
  <rect x="15" y="25" width="1" height="1" fill="#719B1B"/>
  <rect x="16" y="25" width="1" height="1" fill="#739B1A"/>
  <rect x="17" y="25" width="6" height="1" fill="#729A1A"/>
  <rect x="10" y="26" width="12" height="1" fill="#729A1A"/>
  <rect x="11" y="27" width="10" height="1" fill="#729A1A"/>
  <rect x="12" y="28" width="8" height="1" fill="#729A1A"/>
  <rect x="13" y="29" width="6" height="1" fill="#729A1A"/>
  <rect x="14" y="30" width="4" height="1" fill="#729A1A"/>
  </svg>
);

VitestColor.displayName = "VitestColor";
