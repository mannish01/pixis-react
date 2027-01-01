import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CypressColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1" fill="#4FB38D"/>
  <rect x="8" y="1" width="16" height="1" fill="#4FB38D"/>
  <rect x="6" y="2" width="20" height="1" fill="#4FB38D"/>
  <rect x="5" y="3" width="7" height="1" fill="#4FB38D"/>
  <rect x="20" y="3" width="7" height="1" fill="#4FB38D"/>
  <rect x="4" y="4" width="6" height="1" fill="#4FB38D"/>
  <rect x="22" y="4" width="6" height="1" fill="#4FB38D"/>
  <rect x="3" y="5" width="5" height="1" fill="#4FB38D"/>
  <rect x="24" y="5" width="5" height="1" fill="#4FB38D"/>
  <rect x="2" y="6" width="5" height="1" fill="#4FB38D"/>
  <rect x="25" y="6" width="5" height="1" fill="#4FB38D"/>
  <rect x="2" y="7" width="4" height="1" fill="#4FB38D"/>
  <rect x="26" y="7" width="4" height="1" fill="#4FB38D"/>
  <rect x="1" y="8" width="4" height="1" fill="#4FB38D"/>
  <rect x="27" y="8" width="3" height="1" fill="#4FB38D"/>
  <rect x="30" y="8" width="1" height="1" fill="#97DEC0"/>
  <rect x="1" y="9" width="4" height="1" fill="#4FB38D"/>
  <rect x="27" y="9" width="2" height="1" fill="#4FB38D"/>
  <rect x="29" y="9" width="2" height="1" fill="#97DEC0"/>
  <rect x="0" y="10" width="4" height="1" fill="#4FB38D"/>
  <rect x="8" y="10" width="6" height="1" fill="#09293F"/>
  <rect x="16" y="10" width="3" height="1" fill="#09293F"/>
  <rect x="24" y="10" width="4" height="1" fill="#09293F"/>
  <rect x="28" y="10" width="4" height="1" fill="#97DEC0"/>
  <rect x="0" y="11" width="4" height="1" fill="#4FB38D"/>
  <rect x="7" y="11" width="8" height="1" fill="#09293F"/>
  <rect x="16" y="11" width="4" height="1" fill="#09293F"/>
  <rect x="24" y="11" width="4" height="1" fill="#09293F"/>
  <rect x="28" y="11" width="4" height="1" fill="#97DEC0"/>
  <rect x="0" y="12" width="3" height="1" fill="#4FB38D"/>
  <rect x="6" y="12" width="14" height="1" fill="#09293F"/>
  <rect x="23" y="12" width="4" height="1" fill="#09293F"/>
  <rect x="29" y="12" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="13" width="3" height="1" fill="#4FB38D"/>
  <rect x="6" y="13" width="4" height="1" fill="#09293F"/>
  <rect x="12" y="13" width="8" height="1" fill="#09293F"/>
  <rect x="23" y="13" width="4" height="1" fill="#09293F"/>
  <rect x="29" y="13" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="14" width="3" height="1" fill="#4FB38D"/>
  <rect x="5" y="14" width="4" height="1" fill="#09293F"/>
  <rect x="13" y="14" width="8" height="1" fill="#09293F"/>
  <rect x="23" y="14" width="3" height="1" fill="#09293F"/>
  <rect x="29" y="14" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="15" width="3" height="1" fill="#4FB38D"/>
  <rect x="5" y="15" width="4" height="1" fill="#09293F"/>
  <rect x="17" y="15" width="4" height="1" fill="#09293F"/>
  <rect x="22" y="15" width="4" height="1" fill="#09293F"/>
  <rect x="29" y="15" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="16" width="3" height="1" fill="#4FB38D"/>
  <rect x="5" y="16" width="4" height="1" fill="#09293F"/>
  <rect x="18" y="16" width="7" height="1" fill="#09293F"/>
  <rect x="25" y="16" width="1" height="1" fill="#09283F"/>
  <rect x="29" y="16" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="17" width="3" height="1" fill="#4FB38D"/>
  <rect x="5" y="17" width="4" height="1" fill="#09293F"/>
  <rect x="13" y="17" width="4" height="1" fill="#09293F"/>
  <rect x="18" y="17" width="7" height="1" fill="#09293F"/>
  <rect x="29" y="17" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="18" width="3" height="1" fill="#4FB38D"/>
  <rect x="6" y="18" width="4" height="1" fill="#09293F"/>
  <rect x="12" y="18" width="5" height="1" fill="#09293F"/>
  <rect x="19" y="18" width="6" height="1" fill="#09293F"/>
  <rect x="29" y="18" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="19" width="3" height="1" fill="#4FB38D"/>
  <rect x="6" y="19" width="10" height="1" fill="#09293F"/>
  <rect x="19" y="19" width="5" height="1" fill="#09293F"/>
  <rect x="29" y="19" width="3" height="1" fill="#97DEC0"/>
  <rect x="0" y="20" width="4" height="1" fill="#315C55"/>
  <rect x="7" y="20" width="8" height="1" fill="#09293F"/>
  <rect x="19" y="20" width="5" height="1" fill="#09293F"/>
  <rect x="28" y="20" width="4" height="1" fill="#97DEC0"/>
  <rect x="0" y="21" width="4" height="1" fill="#315C55"/>
  <rect x="8" y="21" width="6" height="1" fill="#09293F"/>
  <rect x="20" y="21" width="3" height="1" fill="#09293F"/>
  <rect x="28" y="21" width="4" height="1" fill="#97DEC0"/>
  <rect x="1" y="22" width="4" height="1" fill="#315C55"/>
  <rect x="19" y="22" width="4" height="1" fill="#09293F"/>
  <rect x="27" y="22" width="4" height="1" fill="#97DEC0"/>
  <rect x="1" y="23" width="4" height="1" fill="#315C55"/>
  <rect x="19" y="23" width="4" height="1" fill="#09293F"/>
  <rect x="27" y="23" width="4" height="1" fill="#97DEC0"/>
  <rect x="2" y="24" width="4" height="1" fill="#315C55"/>
  <rect x="18" y="24" width="1" height="1" fill="#08293F"/>
  <rect x="19" y="24" width="3" height="1" fill="#09293F"/>
  <rect x="26" y="24" width="4" height="1" fill="#97DEC0"/>
  <rect x="2" y="25" width="5" height="1" fill="#315C55"/>
  <rect x="18" y="25" width="4" height="1" fill="#09293F"/>
  <rect x="25" y="25" width="5" height="1" fill="#97DEC0"/>
  <rect x="3" y="26" width="5" height="1" fill="#315C55"/>
  <rect x="18" y="26" width="3" height="1" fill="#09293F"/>
  <rect x="24" y="26" width="5" height="1" fill="#97DEC0"/>
  <rect x="4" y="27" width="6" height="1" fill="#315C55"/>
  <rect x="17" y="27" width="4" height="1" fill="#09293F"/>
  <rect x="22" y="27" width="6" height="1" fill="#97DEC0"/>
  <rect x="5" y="28" width="7" height="1" fill="#315C55"/>
  <rect x="17" y="28" width="4" height="1" fill="#09293F"/>
  <rect x="22" y="28" width="5" height="1" fill="#97DEC0"/>
  <rect x="6" y="29" width="14" height="1" fill="#315C55"/>
  <rect x="22" y="29" width="4" height="1" fill="#97DEC0"/>
  <rect x="8" y="30" width="12" height="1" fill="#315C55"/>
  <rect x="23" y="30" width="1" height="1" fill="#97DEC0"/>
  <rect x="10" y="31" width="9" height="1" fill="#315C55"/>
  </svg>
);

CypressColor.displayName = "CypressColor";
