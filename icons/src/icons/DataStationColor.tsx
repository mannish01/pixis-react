import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DataStationColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="19" y="0" width="3" height="1" fill="#252539"/>
  <rect x="18" y="1" width="4" height="1" fill="#252539"/>
  <rect x="16" y="2" width="6" height="1" fill="#252539"/>
  <rect x="15" y="3" width="7" height="1" fill="#252539"/>
  <rect x="28" y="3" width="1" height="1" fill="#252539"/>
  <rect x="13" y="4" width="9" height="1" fill="#252539"/>
  <rect x="26" y="4" width="3" height="1" fill="#252539"/>
  <rect x="12" y="5" width="10" height="1" fill="#252539"/>
  <rect x="25" y="5" width="4" height="1" fill="#252539"/>
  <rect x="11" y="6" width="11" height="1" fill="#252539"/>
  <rect x="24" y="6" width="5" height="1" fill="#252539"/>
  <rect x="9" y="7" width="12" height="1" fill="#252539"/>
  <rect x="22" y="7" width="7" height="1" fill="#252539"/>
  <rect x="8" y="8" width="11" height="1" fill="#252539"/>
  <rect x="21" y="8" width="8" height="1" fill="#252539"/>
  <rect x="6" y="9" width="12" height="1" fill="#252539"/>
  <rect x="19" y="9" width="1" height="1" fill="#252538"/>
  <rect x="20" y="9" width="9" height="1" fill="#252539"/>
  <rect x="5" y="10" width="11" height="1" fill="#252539"/>
  <rect x="18" y="10" width="9" height="1" fill="#252539"/>
  <rect x="4" y="11" width="11" height="1" fill="#252539"/>
  <rect x="17" y="11" width="9" height="1" fill="#252539"/>
  <rect x="28" y="11" width="1" height="1" fill="#252539"/>
  <rect x="3" y="12" width="11" height="1" fill="#252539"/>
  <rect x="15" y="12" width="9" height="1" fill="#252539"/>
  <rect x="26" y="12" width="3" height="1" fill="#252539"/>
  <rect x="3" y="13" width="9" height="1" fill="#252539"/>
  <rect x="14" y="13" width="9" height="1" fill="#252539"/>
  <rect x="25" y="13" width="4" height="1" fill="#252539"/>
  <rect x="3" y="14" width="8" height="1" fill="#252539"/>
  <rect x="13" y="14" width="9" height="1" fill="#252539"/>
  <rect x="24" y="14" width="5" height="1" fill="#252539"/>
  <rect x="3" y="15" width="7" height="1" fill="#252539"/>
  <rect x="11" y="15" width="9" height="1" fill="#252539"/>
  <rect x="22" y="15" width="7" height="1" fill="#252539"/>
  <rect x="3" y="16" width="5" height="1" fill="#252539"/>
  <rect x="10" y="16" width="9" height="1" fill="#252539"/>
  <rect x="21" y="16" width="8" height="1" fill="#252539"/>
  <rect x="3" y="17" width="4" height="1" fill="#252539"/>
  <rect x="8" y="17" width="9" height="1" fill="#252539"/>
  <rect x="19" y="17" width="10" height="1" fill="#252539"/>
  <rect x="3" y="18" width="2" height="1" fill="#252539"/>
  <rect x="7" y="18" width="9" height="1" fill="#252539"/>
  <rect x="18" y="18" width="11" height="1" fill="#252539"/>
  <rect x="3" y="19" width="1" height="1" fill="#252539"/>
  <rect x="6" y="19" width="9" height="1" fill="#252539"/>
  <rect x="17" y="19" width="11" height="1" fill="#252539"/>
  <rect x="4" y="20" width="9" height="1" fill="#252539"/>
  <rect x="15" y="20" width="12" height="1" fill="#252539"/>
  <rect x="3" y="21" width="9" height="1" fill="#252539"/>
  <rect x="14" y="21" width="11" height="1" fill="#252539"/>
  <rect x="3" y="22" width="8" height="1" fill="#252539"/>
  <rect x="12" y="22" width="12" height="1" fill="#252539"/>
  <rect x="3" y="23" width="6" height="1" fill="#252539"/>
  <rect x="11" y="23" width="11" height="1" fill="#252539"/>
  <rect x="3" y="24" width="5" height="1" fill="#252539"/>
  <rect x="10" y="24" width="11" height="1" fill="#252539"/>
  <rect x="3" y="25" width="3" height="1" fill="#252539"/>
  <rect x="9" y="25" width="11" height="1" fill="#252539"/>
  <rect x="3" y="26" width="2" height="1" fill="#252539"/>
  <rect x="9" y="26" width="9" height="1" fill="#252539"/>
  <rect x="9" y="27" width="8" height="1" fill="#252539"/>
  <rect x="9" y="28" width="6" height="1" fill="#252539"/>
  <rect x="9" y="29" width="5" height="1" fill="#252539"/>
  <rect x="9" y="30" width="4" height="1" fill="#252539"/>
  <rect x="9" y="31" width="2" height="1" fill="#252539"/>
  </svg>
);

DataStationColor.displayName = "DataStationColor";
