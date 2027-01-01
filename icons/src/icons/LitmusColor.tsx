import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LitmusColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="6" height="1" fill="#AFA148"/>
  <rect x="16" y="0" width="6" height="1" fill="#E3B23B"/>
  <rect x="8" y="1" width="8" height="1" fill="#AFA148"/>
  <rect x="16" y="1" width="8" height="1" fill="#E3B23B"/>
  <rect x="6" y="2" width="10" height="1" fill="#AFA148"/>
  <rect x="16" y="2" width="9" height="1" fill="#E3B23B"/>
  <rect x="5" y="3" width="2" height="1" fill="#A09440"/>
  <rect x="7" y="3" width="9" height="1" fill="#AFA148"/>
  <rect x="16" y="3" width="9" height="1" fill="#E3B23B"/>
  <rect x="25" y="3" width="2" height="1" fill="#F4A83A"/>
  <rect x="4" y="4" width="4" height="1" fill="#A09440"/>
  <rect x="8" y="4" width="8" height="1" fill="#AFA148"/>
  <rect x="16" y="4" width="8" height="1" fill="#E3B23B"/>
  <rect x="24" y="4" width="4" height="1" fill="#F4A83A"/>
  <rect x="3" y="5" width="5" height="1" fill="#A09440"/>
  <rect x="8" y="5" width="8" height="1" fill="#AFA148"/>
  <rect x="16" y="5" width="8" height="1" fill="#E3B23B"/>
  <rect x="24" y="5" width="5" height="1" fill="#F4A83A"/>
  <rect x="2" y="6" width="7" height="1" fill="#A09440"/>
  <rect x="9" y="6" width="7" height="1" fill="#AFA148"/>
  <rect x="16" y="6" width="7" height="1" fill="#E3B23B"/>
  <rect x="23" y="6" width="7" height="1" fill="#F4A83A"/>
  <rect x="2" y="7" width="8" height="1" fill="#A09440"/>
  <rect x="10" y="7" width="6" height="1" fill="#AFA148"/>
  <rect x="16" y="7" width="6" height="1" fill="#E3B23B"/>
  <rect x="22" y="7" width="8" height="1" fill="#F4A83A"/>
  <rect x="1" y="8" width="9" height="1" fill="#A09440"/>
  <rect x="10" y="8" width="6" height="1" fill="#AFA148"/>
  <rect x="16" y="8" width="5" height="1" fill="#E3B23B"/>
  <rect x="21" y="8" width="10" height="1" fill="#F4A83A"/>
  <rect x="1" y="9" width="10" height="1" fill="#A09440"/>
  <rect x="11" y="9" width="5" height="1" fill="#AFA148"/>
  <rect x="16" y="9" width="5" height="1" fill="#E3B23B"/>
  <rect x="21" y="9" width="10" height="1" fill="#F4A83A"/>
  <rect x="0" y="10" width="1" height="1" fill="#A19440"/>
  <rect x="1" y="10" width="11" height="1" fill="#A09440"/>
  <rect x="12" y="10" width="2" height="1" fill="#AFA148"/>
  <rect x="18" y="10" width="2" height="1" fill="#E3B23B"/>
  <rect x="20" y="10" width="11" height="1" fill="#F4A83A"/>
  <rect x="31" y="10" width="1" height="1" fill="#F4A73A"/>
  <rect x="0" y="11" width="2" height="1" fill="#6A7A55"/>
  <rect x="2" y="11" width="10" height="1" fill="#A09440"/>
  <rect x="20" y="11" width="10" height="1" fill="#F4A83A"/>
  <rect x="30" y="11" width="2" height="1" fill="#E6703E"/>
  <rect x="0" y="12" width="5" height="1" fill="#6A7A55"/>
  <rect x="5" y="12" width="6" height="1" fill="#A09440"/>
  <rect x="21" y="12" width="6" height="1" fill="#F4A83A"/>
  <rect x="27" y="12" width="5" height="1" fill="#E6703E"/>
  <rect x="0" y="13" width="8" height="1" fill="#6A7A55"/>
  <rect x="8" y="13" width="3" height="1" fill="#A09440"/>
  <rect x="21" y="13" width="3" height="1" fill="#F4A83A"/>
  <rect x="24" y="13" width="8" height="1" fill="#E6703E"/>
  <rect x="0" y="14" width="10" height="1" fill="#6A7A55"/>
  <rect x="22" y="14" width="10" height="1" fill="#E6703E"/>
  <rect x="0" y="15" width="10" height="1" fill="#6A7A55"/>
  <rect x="22" y="15" width="10" height="1" fill="#E6703E"/>
  <rect x="0" y="16" width="10" height="1" fill="#6A7A55"/>
  <rect x="22" y="16" width="10" height="1" fill="#E6703E"/>
  <rect x="0" y="17" width="10" height="1" fill="#6A7A55"/>
  <rect x="22" y="17" width="10" height="1" fill="#E6703E"/>
  <rect x="0" y="18" width="8" height="1" fill="#6A7A55"/>
  <rect x="8" y="18" width="2" height="1" fill="#4C5C59"/>
  <rect x="21" y="18" width="3" height="1" fill="#D65841"/>
  <rect x="24" y="18" width="8" height="1" fill="#E6703E"/>
  <rect x="0" y="19" width="5" height="1" fill="#6A7A55"/>
  <rect x="5" y="19" width="6" height="1" fill="#4C5C59"/>
  <rect x="21" y="19" width="6" height="1" fill="#D65841"/>
  <rect x="27" y="19" width="5" height="1" fill="#E6703E"/>
  <rect x="0" y="20" width="2" height="1" fill="#6A7A55"/>
  <rect x="2" y="20" width="10" height="1" fill="#4C5C59"/>
  <rect x="20" y="20" width="10" height="1" fill="#D65841"/>
  <rect x="30" y="20" width="2" height="1" fill="#E6703E"/>
  <rect x="0" y="21" width="12" height="1" fill="#4C5C59"/>
  <rect x="12" y="21" width="1" height="1" fill="#48555D"/>
  <rect x="19" y="21" width="1" height="1" fill="#903024"/>
  <rect x="20" y="21" width="12" height="1" fill="#D65841"/>
  <rect x="1" y="22" width="10" height="1" fill="#4C5C59"/>
  <rect x="11" y="22" width="5" height="1" fill="#48555D"/>
  <rect x="16" y="22" width="5" height="1" fill="#903024"/>
  <rect x="21" y="22" width="10" height="1" fill="#D65841"/>
  <rect x="1" y="23" width="10" height="1" fill="#4C5C59"/>
  <rect x="11" y="23" width="5" height="1" fill="#48555D"/>
  <rect x="16" y="23" width="5" height="1" fill="#903024"/>
  <rect x="21" y="23" width="10" height="1" fill="#D65841"/>
  <rect x="2" y="24" width="8" height="1" fill="#4C5C59"/>
  <rect x="10" y="24" width="6" height="1" fill="#48555D"/>
  <rect x="16" y="24" width="6" height="1" fill="#903024"/>
  <rect x="22" y="24" width="8" height="1" fill="#D65841"/>
  <rect x="2" y="25" width="7" height="1" fill="#4C5C59"/>
  <rect x="9" y="25" width="7" height="1" fill="#48555D"/>
  <rect x="16" y="25" width="7" height="1" fill="#903024"/>
  <rect x="23" y="25" width="7" height="1" fill="#D65841"/>
  <rect x="3" y="26" width="5" height="1" fill="#4C5C59"/>
  <rect x="8" y="26" width="8" height="1" fill="#48555D"/>
  <rect x="16" y="26" width="8" height="1" fill="#903024"/>
  <rect x="24" y="26" width="5" height="1" fill="#D65841"/>
  <rect x="4" y="27" width="4" height="1" fill="#4C5C59"/>
  <rect x="8" y="27" width="8" height="1" fill="#48555D"/>
  <rect x="16" y="27" width="8" height="1" fill="#903024"/>
  <rect x="24" y="27" width="4" height="1" fill="#D65841"/>
  <rect x="5" y="28" width="2" height="1" fill="#4C5C59"/>
  <rect x="7" y="28" width="9" height="1" fill="#48555D"/>
  <rect x="16" y="28" width="9" height="1" fill="#903024"/>
  <rect x="25" y="28" width="2" height="1" fill="#D65841"/>
  <rect x="7" y="29" width="9" height="1" fill="#48555D"/>
  <rect x="16" y="29" width="10" height="1" fill="#903024"/>
  <rect x="8" y="30" width="8" height="1" fill="#48555D"/>
  <rect x="16" y="30" width="8" height="1" fill="#903024"/>
  <rect x="10" y="31" width="6" height="1" fill="#48555D"/>
  <rect x="16" y="31" width="6" height="1" fill="#903024"/>
  </svg>
);

LitmusColor.displayName = "LitmusColor";
