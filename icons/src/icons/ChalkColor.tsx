import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ChalkColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="8" width="3" height="1" fill="#ED8A8A"/>
  <rect x="5" y="8" width="1" height="1" fill="#EC8A8A"/>
  <rect x="6" y="8" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="8" width="3" height="1" fill="#A7D5A8"/>
  <rect x="15" y="8" width="3" height="1" fill="#F9D472"/>
  <rect x="20" y="8" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="8" width="3" height="1" fill="#D8ABD7"/>
  <rect x="29" y="8" width="3" height="1" fill="#D8ABD7"/>
  <rect x="1" y="9" width="5" height="1" fill="#ED8A8A"/>
  <rect x="6" y="9" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="9" width="3" height="1" fill="#A7D5A8"/>
  <rect x="15" y="9" width="3" height="1" fill="#F9D472"/>
  <rect x="20" y="9" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="9" width="7" height="1" fill="#D8ABD7"/>
  <rect x="0" y="10" width="6" height="1" fill="#ED8A8A"/>
  <rect x="6" y="10" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="10" width="3" height="1" fill="#A7D5A8"/>
  <rect x="14" y="10" width="4" height="1" fill="#F9D472"/>
  <rect x="20" y="10" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="10" width="6" height="1" fill="#D8ABD7"/>
  <rect x="0" y="11" width="4" height="1" fill="#ED8A8A"/>
  <rect x="6" y="11" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="11" width="3" height="1" fill="#A7D5A8"/>
  <rect x="14" y="11" width="4" height="1" fill="#F9D472"/>
  <rect x="20" y="11" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="11" width="6" height="1" fill="#D8ABD7"/>
  <rect x="0" y="12" width="3" height="1" fill="#ED8A8A"/>
  <rect x="6" y="12" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="12" width="3" height="1" fill="#A7D5A8"/>
  <rect x="14" y="12" width="4" height="1" fill="#F9D472"/>
  <rect x="20" y="12" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="12" width="5" height="1" fill="#D8ABD7"/>
  <rect x="0" y="13" width="3" height="1" fill="#ED8A8A"/>
  <rect x="6" y="13" width="7" height="1" fill="#A7D5A8"/>
  <rect x="14" y="13" width="5" height="1" fill="#F9D472"/>
  <rect x="20" y="13" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="13" width="4" height="1" fill="#D8ABD7"/>
  <rect x="0" y="14" width="2" height="1" fill="#ED8A8A"/>
  <rect x="6" y="14" width="7" height="1" fill="#A7D5A8"/>
  <rect x="14" y="14" width="5" height="1" fill="#F9D472"/>
  <rect x="20" y="14" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="14" width="4" height="1" fill="#D8ABD7"/>
  <rect x="0" y="15" width="2" height="1" fill="#ED8A8A"/>
  <rect x="6" y="15" width="7" height="1" fill="#A7D5A8"/>
  <rect x="13" y="15" width="6" height="1" fill="#F9D472"/>
  <rect x="20" y="15" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="15" width="5" height="1" fill="#D8ABD7"/>
  <rect x="0" y="16" width="3" height="1" fill="#ED8A8A"/>
  <rect x="6" y="16" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="16" width="3" height="1" fill="#A7D5A8"/>
  <rect x="13" y="16" width="6" height="1" fill="#F9D472"/>
  <rect x="20" y="16" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="16" width="6" height="1" fill="#D8ABD7"/>
  <rect x="0" y="17" width="3" height="1" fill="#ED8A8A"/>
  <rect x="6" y="17" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="17" width="3" height="1" fill="#A7D5A8"/>
  <rect x="13" y="17" width="7" height="1" fill="#F9D472"/>
  <rect x="20" y="17" width="3" height="1" fill="#76A9D8"/>
  <rect x="25" y="17" width="6" height="1" fill="#D8ABD7"/>
  <rect x="0" y="18" width="5" height="1" fill="#ED8A8A"/>
  <rect x="6" y="18" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="18" width="3" height="1" fill="#A7D5A8"/>
  <rect x="13" y="18" width="3" height="1" fill="#F9D472"/>
  <rect x="17" y="18" width="3" height="1" fill="#F9D472"/>
  <rect x="20" y="18" width="5" height="1" fill="#76A9D8"/>
  <rect x="25" y="18" width="7" height="1" fill="#D8ABD7"/>
  <rect x="1" y="19" width="5" height="1" fill="#ED8A8A"/>
  <rect x="6" y="19" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="19" width="3" height="1" fill="#A7D5A8"/>
  <rect x="13" y="19" width="2" height="1" fill="#F9D472"/>
  <rect x="17" y="19" width="3" height="1" fill="#F9D472"/>
  <rect x="20" y="19" width="5" height="1" fill="#76A9D8"/>
  <rect x="25" y="19" width="7" height="1" fill="#D8ABD7"/>
  <rect x="1" y="20" width="5" height="1" fill="#ED8A8A"/>
  <rect x="6" y="20" width="3" height="1" fill="#A7D5A8"/>
  <rect x="10" y="20" width="3" height="1" fill="#A7D5A8"/>
  <rect x="13" y="20" width="2" height="1" fill="#F9D472"/>
  <rect x="17" y="20" width="3" height="1" fill="#F9D472"/>
  <rect x="20" y="20" width="5" height="1" fill="#76A9D8"/>
  <rect x="25" y="20" width="3" height="1" fill="#D8ABD7"/>
  <rect x="29" y="20" width="3" height="1" fill="#D8ABD7"/>
  <rect x="0" y="21" width="32" height="1" fill="#72D4D7"/>
  <rect x="0" y="22" width="32" height="1" fill="#72D4D7"/>
  <rect x="0" y="23" width="32" height="1" fill="#72D4D7"/>
  </svg>
);

ChalkColor.displayName = "ChalkColor";
