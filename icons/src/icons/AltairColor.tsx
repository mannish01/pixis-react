import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AltairColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="6" height="1" fill="#368CBF"/>
  <rect x="13" y="1" width="6" height="1" fill="#368CBF"/>
  <rect x="13" y="2" width="6" height="1" fill="#368CBF"/>
  <rect x="12" y="3" width="1" height="1" fill="#33363B"/>
  <rect x="13" y="3" width="6" height="1" fill="#368CBF"/>
  <rect x="19" y="3" width="1" height="1" fill="#33363B"/>
  <rect x="11" y="4" width="3" height="1" fill="#33363B"/>
  <rect x="14" y="4" width="4" height="1" fill="#368CBF"/>
  <rect x="18" y="4" width="3" height="1" fill="#33363B"/>
  <rect x="9" y="5" width="4" height="1" fill="#33363B"/>
  <rect x="13" y="5" width="6" height="1" fill="#368CBF"/>
  <rect x="19" y="5" width="4" height="1" fill="#33363B"/>
  <rect x="3" y="6" width="3" height="1" fill="#7EBC59"/>
  <rect x="7" y="6" width="5" height="1" fill="#33363B"/>
  <rect x="12" y="6" width="3" height="1" fill="#368CBF"/>
  <rect x="17" y="6" width="3" height="1" fill="#368CBF"/>
  <rect x="20" y="6" width="5" height="1" fill="#33363B"/>
  <rect x="25" y="6" width="4" height="1" fill="#7EBC59"/>
  <rect x="2" y="7" width="5" height="1" fill="#7EBC59"/>
  <rect x="7" y="7" width="4" height="1" fill="#33363B"/>
  <rect x="12" y="7" width="3" height="1" fill="#368CBF"/>
  <rect x="17" y="7" width="3" height="1" fill="#368CBF"/>
  <rect x="21" y="7" width="4" height="1" fill="#33363B"/>
  <rect x="25" y="7" width="5" height="1" fill="#7EBC59"/>
  <rect x="1" y="8" width="6" height="1" fill="#7EBC59"/>
  <rect x="7" y="8" width="2" height="1" fill="#33363B"/>
  <rect x="11" y="8" width="3" height="1" fill="#368CBF"/>
  <rect x="18" y="8" width="3" height="1" fill="#368CBF"/>
  <rect x="23" y="8" width="1" height="1" fill="#33363B"/>
  <rect x="24" y="8" width="7" height="1" fill="#7EBC59"/>
  <rect x="1" y="9" width="7" height="1" fill="#7EBC59"/>
  <rect x="11" y="9" width="3" height="1" fill="#368CBF"/>
  <rect x="18" y="9" width="3" height="1" fill="#368CBF"/>
  <rect x="24" y="9" width="7" height="1" fill="#7EBC59"/>
  <rect x="1" y="10" width="7" height="1" fill="#7EBC59"/>
  <rect x="10" y="10" width="3" height="1" fill="#368CBF"/>
  <rect x="19" y="10" width="3" height="1" fill="#368CBF"/>
  <rect x="24" y="10" width="7" height="1" fill="#7EBC59"/>
  <rect x="2" y="11" width="5" height="1" fill="#7EBC59"/>
  <rect x="9" y="11" width="1" height="1" fill="#358CBE"/>
  <rect x="10" y="11" width="3" height="1" fill="#368CBF"/>
  <rect x="19" y="11" width="3" height="1" fill="#368CBF"/>
  <rect x="22" y="11" width="1" height="1" fill="#378CBF"/>
  <rect x="25" y="11" width="5" height="1" fill="#7EBC59"/>
  <rect x="3" y="12" width="1" height="1" fill="#7EBC59"/>
  <rect x="4" y="12" width="1" height="1" fill="#33363B"/>
  <rect x="5" y="12" width="1" height="1" fill="#7EBC59"/>
  <rect x="9" y="12" width="3" height="1" fill="#368CBF"/>
  <rect x="20" y="12" width="3" height="1" fill="#368CBF"/>
  <rect x="26" y="12" width="2" height="1" fill="#33363B"/>
  <rect x="28" y="12" width="1" height="1" fill="#7EBC59"/>
  <rect x="3" y="13" width="3" height="1" fill="#33363B"/>
  <rect x="8" y="13" width="3" height="1" fill="#368CBF"/>
  <rect x="21" y="13" width="3" height="1" fill="#368CBF"/>
  <rect x="26" y="13" width="3" height="1" fill="#33363B"/>
  <rect x="3" y="14" width="3" height="1" fill="#33363B"/>
  <rect x="8" y="14" width="3" height="1" fill="#368CBF"/>
  <rect x="21" y="14" width="3" height="1" fill="#368CBF"/>
  <rect x="26" y="14" width="3" height="1" fill="#33363B"/>
  <rect x="3" y="15" width="3" height="1" fill="#33363B"/>
  <rect x="7" y="15" width="3" height="1" fill="#368CBF"/>
  <rect x="22" y="15" width="3" height="1" fill="#368CBF"/>
  <rect x="26" y="15" width="3" height="1" fill="#33363B"/>
  <rect x="3" y="16" width="3" height="1" fill="#33363B"/>
  <rect x="7" y="16" width="3" height="1" fill="#368CBF"/>
  <rect x="22" y="16" width="3" height="1" fill="#368CBF"/>
  <rect x="26" y="16" width="3" height="1" fill="#33363B"/>
  <rect x="3" y="17" width="3" height="1" fill="#33363B"/>
  <rect x="6" y="17" width="3" height="1" fill="#368CBF"/>
  <rect x="23" y="17" width="3" height="1" fill="#368CBF"/>
  <rect x="26" y="17" width="3" height="1" fill="#33363B"/>
  <rect x="3" y="18" width="3" height="1" fill="#33363B"/>
  <rect x="6" y="18" width="2" height="1" fill="#368CBF"/>
  <rect x="8" y="18" width="1" height="1" fill="#378CBF"/>
  <rect x="23" y="18" width="1" height="1" fill="#358CBF"/>
  <rect x="24" y="18" width="2" height="1" fill="#368CBF"/>
  <rect x="26" y="18" width="3" height="1" fill="#33363B"/>
  <rect x="3" y="19" width="1" height="1" fill="#368CBF"/>
  <rect x="4" y="19" width="1" height="1" fill="#33363B"/>
  <rect x="5" y="19" width="3" height="1" fill="#368CBF"/>
  <rect x="24" y="19" width="3" height="1" fill="#368CBF"/>
  <rect x="27" y="19" width="1" height="1" fill="#33363B"/>
  <rect x="28" y="19" width="1" height="1" fill="#368CBF"/>
  <rect x="2" y="20" width="5" height="1" fill="#368CBF"/>
  <rect x="25" y="20" width="5" height="1" fill="#368CBF"/>
  <rect x="1" y="21" width="30" height="1" fill="#368CBF"/>
  <rect x="1" y="22" width="30" height="1" fill="#368CBF"/>
  <rect x="1" y="23" width="30" height="1" fill="#368CBF"/>
  <rect x="2" y="24" width="5" height="1" fill="#368CBF"/>
  <rect x="7" y="24" width="4" height="1" fill="#33363B"/>
  <rect x="21" y="24" width="4" height="1" fill="#33363B"/>
  <rect x="25" y="24" width="5" height="1" fill="#368CBF"/>
  <rect x="3" y="25" width="4" height="1" fill="#368CBF"/>
  <rect x="7" y="25" width="5" height="1" fill="#33363B"/>
  <rect x="20" y="25" width="5" height="1" fill="#33363B"/>
  <rect x="25" y="25" width="4" height="1" fill="#368CBF"/>
  <rect x="9" y="26" width="5" height="1" fill="#33363B"/>
  <rect x="14" y="26" width="4" height="1" fill="#7EBC59"/>
  <rect x="18" y="26" width="5" height="1" fill="#33363B"/>
  <rect x="11" y="27" width="3" height="1" fill="#33363B"/>
  <rect x="14" y="27" width="4" height="1" fill="#7EBC59"/>
  <rect x="18" y="27" width="3" height="1" fill="#33363B"/>
  <rect x="12" y="28" width="1" height="1" fill="#33363B"/>
  <rect x="13" y="28" width="6" height="1" fill="#7EBC59"/>
  <rect x="19" y="28" width="1" height="1" fill="#33363B"/>
  <rect x="13" y="29" width="6" height="1" fill="#7EBC59"/>
  <rect x="13" y="30" width="6" height="1" fill="#7EBC59"/>
  <rect x="13" y="31" width="6" height="1" fill="#7EBC59"/>
  </svg>
);

AltairColor.displayName = "AltairColor";
