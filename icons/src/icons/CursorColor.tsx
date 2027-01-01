import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CursorColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="1" height="1" fill="#54544F"/>
  <rect x="14" y="0" width="2" height="1" fill="#55544F"/>
  <rect x="16" y="0" width="2" height="1" fill="#43413C"/>
  <rect x="12" y="1" width="4" height="1" fill="#55544F"/>
  <rect x="16" y="1" width="4" height="1" fill="#43413C"/>
  <rect x="10" y="2" width="6" height="1" fill="#55544F"/>
  <rect x="16" y="2" width="6" height="1" fill="#43413C"/>
  <rect x="8" y="3" width="8" height="1" fill="#55544F"/>
  <rect x="16" y="3" width="8" height="1" fill="#43413C"/>
  <rect x="7" y="4" width="9" height="1" fill="#55544F"/>
  <rect x="16" y="4" width="9" height="1" fill="#43413C"/>
  <rect x="5" y="5" width="11" height="1" fill="#55544F"/>
  <rect x="16" y="5" width="11" height="1" fill="#43413C"/>
  <rect x="3" y="6" width="13" height="1" fill="#55544F"/>
  <rect x="16" y="6" width="13" height="1" fill="#43413C"/>
  <rect x="2" y="7" width="14" height="1" fill="#55544F"/>
  <rect x="16" y="7" width="14" height="1" fill="#43413C"/>
  <rect x="2" y="8" width="2" height="1" fill="#55544F"/>
  <rect x="4" y="8" width="24" height="1" fill="#FFFFFF"/>
  <rect x="28" y="8" width="2" height="1" fill="#43413C"/>
  <rect x="2" y="9" width="3" height="1" fill="#55544F"/>
  <rect x="5" y="9" width="22" height="1" fill="#FFFFFF"/>
  <rect x="27" y="9" width="2" height="1" fill="#D6D5D2"/>
  <rect x="29" y="9" width="1" height="1" fill="#43413C"/>
  <rect x="2" y="10" width="4" height="1" fill="#55544F"/>
  <rect x="6" y="10" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="10" width="2" height="1" fill="#D6D5D2"/>
  <rect x="28" y="10" width="2" height="1" fill="#43413C"/>
  <rect x="2" y="11" width="6" height="1" fill="#55544F"/>
  <rect x="8" y="11" width="16" height="1" fill="#FFFFFF"/>
  <rect x="24" y="11" width="3" height="1" fill="#D6D5D2"/>
  <rect x="27" y="11" width="3" height="1" fill="#43413C"/>
  <rect x="2" y="12" width="8" height="1" fill="#55544F"/>
  <rect x="10" y="12" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="12" width="5" height="1" fill="#D6D5D2"/>
  <rect x="27" y="12" width="3" height="1" fill="#43413C"/>
  <rect x="2" y="13" width="10" height="1" fill="#55544F"/>
  <rect x="12" y="13" width="8" height="1" fill="#FFFFFF"/>
  <rect x="20" y="13" width="6" height="1" fill="#D6D5D2"/>
  <rect x="26" y="13" width="4" height="1" fill="#43413C"/>
  <rect x="2" y="14" width="11" height="1" fill="#55544F"/>
  <rect x="13" y="14" width="6" height="1" fill="#FFFFFF"/>
  <rect x="19" y="14" width="7" height="1" fill="#D6D5D2"/>
  <rect x="26" y="14" width="4" height="1" fill="#43413C"/>
  <rect x="2" y="15" width="13" height="1" fill="#55544F"/>
  <rect x="15" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="15" width="8" height="1" fill="#D6D5D2"/>
  <rect x="25" y="15" width="5" height="1" fill="#43413C"/>
  <rect x="2" y="16" width="13" height="1" fill="#55544F"/>
  <rect x="15" y="16" width="1" height="1" fill="#72716D"/>
  <rect x="16" y="16" width="9" height="1" fill="#D6D5D2"/>
  <rect x="25" y="16" width="5" height="1" fill="#43413C"/>
  <rect x="2" y="17" width="11" height="1" fill="#55544F"/>
  <rect x="13" y="17" width="3" height="1" fill="#72716D"/>
  <rect x="16" y="17" width="8" height="1" fill="#D6D5D2"/>
  <rect x="24" y="17" width="6" height="1" fill="#43413C"/>
  <rect x="2" y="18" width="10" height="1" fill="#55544F"/>
  <rect x="12" y="18" width="4" height="1" fill="#72716D"/>
  <rect x="16" y="18" width="7" height="1" fill="#D6D5D2"/>
  <rect x="23" y="18" width="7" height="1" fill="#43413C"/>
  <rect x="2" y="19" width="8" height="1" fill="#55544F"/>
  <rect x="10" y="19" width="6" height="1" fill="#72716D"/>
  <rect x="16" y="19" width="7" height="1" fill="#D6D5D2"/>
  <rect x="23" y="19" width="7" height="1" fill="#43413C"/>
  <rect x="2" y="20" width="6" height="1" fill="#55544F"/>
  <rect x="8" y="20" width="8" height="1" fill="#72716D"/>
  <rect x="16" y="20" width="6" height="1" fill="#D6D5D2"/>
  <rect x="22" y="20" width="2" height="1" fill="#72716D"/>
  <rect x="24" y="20" width="6" height="1" fill="#43413C"/>
  <rect x="2" y="21" width="4" height="1" fill="#55544F"/>
  <rect x="6" y="21" width="10" height="1" fill="#72716D"/>
  <rect x="16" y="21" width="6" height="1" fill="#D6D5D2"/>
  <rect x="22" y="21" width="3" height="1" fill="#72716D"/>
  <rect x="25" y="21" width="5" height="1" fill="#43413C"/>
  <rect x="2" y="22" width="3" height="1" fill="#55544F"/>
  <rect x="5" y="22" width="11" height="1" fill="#72716D"/>
  <rect x="16" y="22" width="5" height="1" fill="#D6D5D2"/>
  <rect x="21" y="22" width="6" height="1" fill="#72716D"/>
  <rect x="27" y="22" width="3" height="1" fill="#43413C"/>
  <rect x="2" y="23" width="1" height="1" fill="#55544F"/>
  <rect x="3" y="23" width="13" height="1" fill="#72716D"/>
  <rect x="16" y="23" width="5" height="1" fill="#D6D5D2"/>
  <rect x="21" y="23" width="8" height="1" fill="#72716D"/>
  <rect x="29" y="23" width="1" height="1" fill="#43413C"/>
  <rect x="2" y="24" width="14" height="1" fill="#72716D"/>
  <rect x="16" y="24" width="4" height="1" fill="#D6D5D2"/>
  <rect x="20" y="24" width="10" height="1" fill="#72716D"/>
  <rect x="3" y="25" width="13" height="1" fill="#72716D"/>
  <rect x="16" y="25" width="3" height="1" fill="#D6D5D2"/>
  <rect x="19" y="25" width="10" height="1" fill="#72716D"/>
  <rect x="5" y="26" width="11" height="1" fill="#72716D"/>
  <rect x="16" y="26" width="3" height="1" fill="#D6D5D2"/>
  <rect x="19" y="26" width="8" height="1" fill="#72716D"/>
  <rect x="7" y="27" width="9" height="1" fill="#72716D"/>
  <rect x="16" y="27" width="2" height="1" fill="#D6D5D2"/>
  <rect x="18" y="27" width="7" height="1" fill="#72716D"/>
  <rect x="8" y="28" width="8" height="1" fill="#72716D"/>
  <rect x="16" y="28" width="2" height="1" fill="#D6D5D2"/>
  <rect x="18" y="28" width="6" height="1" fill="#72716D"/>
  <rect x="10" y="29" width="6" height="1" fill="#72716D"/>
  <rect x="16" y="29" width="1" height="1" fill="#D6D5D2"/>
  <rect x="17" y="29" width="5" height="1" fill="#72716D"/>
  <rect x="12" y="30" width="8" height="1" fill="#72716D"/>
  <rect x="14" y="31" width="4" height="1" fill="#72716D"/>
  </svg>
);

CursorColor.displayName = "CursorColor";
