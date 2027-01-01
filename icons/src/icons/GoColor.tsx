import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="10" width="1" height="1" fill="#00ABD7"/>
  <rect x="12" y="10" width="7" height="1" fill="#00ACD7"/>
  <rect x="23" y="10" width="7" height="1" fill="#00ACD7"/>
  <rect x="10" y="11" width="10" height="1" fill="#00ACD7"/>
  <rect x="21" y="11" width="10" height="1" fill="#00ACD7"/>
  <rect x="9" y="12" width="23" height="1" fill="#00ACD7"/>
  <rect x="2" y="13" width="30" height="1" fill="#00ACD7"/>
  <rect x="0" y="14" width="13" height="1" fill="#00ACD7"/>
  <rect x="14" y="14" width="10" height="1" fill="#00ACD7"/>
  <rect x="28" y="14" width="4" height="1" fill="#00ACD7"/>
  <rect x="0" y="15" width="13" height="1" fill="#00ACD7"/>
  <rect x="14" y="15" width="10" height="1" fill="#00ACD7"/>
  <rect x="28" y="15" width="4" height="1" fill="#00ACD7"/>
  <rect x="3" y="16" width="9" height="1" fill="#00ACD7"/>
  <rect x="13" y="16" width="10" height="1" fill="#00ACD7"/>
  <rect x="28" y="16" width="4" height="1" fill="#00ACD7"/>
  <rect x="8" y="17" width="16" height="1" fill="#00ACD7"/>
  <rect x="27" y="17" width="5" height="1" fill="#00ACD7"/>
  <rect x="8" y="18" width="24" height="1" fill="#00ACD7"/>
  <rect x="9" y="19" width="22" height="1" fill="#00ACD7"/>
  <rect x="9" y="20" width="10" height="1" fill="#00ACD7"/>
  <rect x="20" y="20" width="10" height="1" fill="#00ACD7"/>
  <rect x="10" y="21" width="8" height="1" fill="#00ACD7"/>
  <rect x="21" y="21" width="1" height="1" fill="#00ADD6"/>
  <rect x="22" y="21" width="7" height="1" fill="#00ACD7"/>
  </svg>
);

GoColor.displayName = "GoColor";
