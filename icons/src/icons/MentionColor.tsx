import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MentionColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="12" width="2" height="1" fill="#00A0DE"/>
  <rect x="0" y="13" width="6" height="1" fill="#00A0DE"/>
  <rect x="21" y="13" width="1" height="1" fill="#5A7281"/>
  <rect x="23" y="13" width="2" height="1" fill="#5A7281"/>
  <rect x="0" y="14" width="6" height="1" fill="#00A0DE"/>
  <rect x="7" y="14" width="6" height="1" fill="#5A7281"/>
  <rect x="14" y="14" width="18" height="1" fill="#5A7281"/>
  <rect x="0" y="15" width="7" height="1" fill="#00A0DE"/>
  <rect x="7" y="15" width="25" height="1" fill="#5A7281"/>
  <rect x="0" y="16" width="7" height="1" fill="#00A0DE"/>
  <rect x="8" y="16" width="1" height="1" fill="#5A7281"/>
  <rect x="10" y="16" width="1" height="1" fill="#5A7281"/>
  <rect x="12" y="16" width="10" height="1" fill="#5A7281"/>
  <rect x="23" y="16" width="3" height="1" fill="#5A7281"/>
  <rect x="27" y="16" width="5" height="1" fill="#5A7281"/>
  <rect x="0" y="17" width="6" height="1" fill="#00A0DE"/>
  <rect x="7" y="17" width="25" height="1" fill="#5A7281"/>
  <rect x="0" y="18" width="6" height="1" fill="#00A0DE"/>
  <rect x="14" y="18" width="2" height="1" fill="#5A7281"/>
  <rect x="21" y="18" width="2" height="1" fill="#5A7281"/>
  <rect x="25" y="18" width="2" height="1" fill="#5A7281"/>
  <rect x="2" y="19" width="2" height="1" fill="#00A0DE"/>
  </svg>
);

MentionColor.displayName = "MentionColor";
