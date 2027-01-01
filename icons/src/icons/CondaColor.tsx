import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CondaColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="12" width="2" height="1" fill="#43B02A"/>
  <rect x="4" y="12" width="1" height="1" fill="#FFFFFF"/>
  <rect x="8" y="12" width="3" height="1" fill="#43B02A"/>
  <rect x="13" y="12" width="2" height="1" fill="#43B02A"/>
  <rect x="17" y="12" width="7" height="1" fill="#43B02A"/>
  <rect x="28" y="12" width="2" height="1" fill="#43B02A"/>
  <rect x="0" y="13" width="4" height="1" fill="#FFFFFF"/>
  <rect x="4" y="13" width="8" height="1" fill="#43B02A"/>
  <rect x="13" y="13" width="3" height="1" fill="#43B02A"/>
  <rect x="17" y="13" width="9" height="1" fill="#43B02A"/>
  <rect x="28" y="13" width="2" height="1" fill="#43B02A"/>
  <rect x="0" y="14" width="2" height="1" fill="#43B02A"/>
  <rect x="2" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="4" y="14" width="5" height="1" fill="#43B02A"/>
  <rect x="10" y="14" width="12" height="1" fill="#43B02A"/>
  <rect x="23" y="14" width="3" height="1" fill="#43B02A"/>
  <rect x="27" y="14" width="4" height="1" fill="#43B02A"/>
  <rect x="0" y="15" width="2" height="1" fill="#43B02A"/>
  <rect x="6" y="15" width="2" height="1" fill="#43B02A"/>
  <rect x="11" y="15" width="11" height="1" fill="#43B02A"/>
  <rect x="24" y="15" width="7" height="1" fill="#43B02A"/>
  <rect x="0" y="16" width="2" height="1" fill="#43B02A"/>
  <rect x="6" y="16" width="2" height="1" fill="#43B02A"/>
  <rect x="11" y="16" width="11" height="1" fill="#43B02A"/>
  <rect x="24" y="16" width="8" height="1" fill="#43B02A"/>
  <rect x="0" y="17" width="1" height="1" fill="#43B02A"/>
  <rect x="1" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="2" y="17" width="7" height="1" fill="#43B02A"/>
  <rect x="10" y="17" width="5" height="1" fill="#43B02A"/>
  <rect x="16" y="17" width="6" height="1" fill="#43B02A"/>
  <rect x="23" y="17" width="9" height="1" fill="#43B02A"/>
  <rect x="0" y="18" width="2" height="1" fill="#43B02A"/>
  <rect x="2" y="18" width="3" height="1" fill="#FFFFFF"/>
  <rect x="5" y="18" width="7" height="1" fill="#43B02A"/>
  <rect x="13" y="18" width="2" height="1" fill="#43B02A"/>
  <rect x="17" y="18" width="11" height="1" fill="#43B02A"/>
  <rect x="30" y="18" width="2" height="1" fill="#43B02A"/>
  <rect x="2" y="19" width="3" height="1" fill="#43B02A"/>
  <rect x="8" y="19" width="3" height="1" fill="#43B02A"/>
  <rect x="13" y="19" width="2" height="1" fill="#43B02A"/>
  <rect x="18" y="19" width="6" height="1" fill="#43B02A"/>
  <rect x="25" y="19" width="3" height="1" fill="#43B02A"/>
  <rect x="30" y="19" width="2" height="1" fill="#43B02A"/>
  </svg>
);

CondaColor.displayName = "CondaColor";
