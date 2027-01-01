import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MetabaseColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="6" width="4" height="1" fill="#509EE3"/>
  <rect x="25" y="6" width="4" height="1" fill="#509EE3"/>
  <rect x="3" y="7" width="5" height="1" fill="#509EE3"/>
  <rect x="24" y="7" width="5" height="1" fill="#509EE3"/>
  <rect x="3" y="8" width="5" height="1" fill="#509EE3"/>
  <rect x="24" y="8" width="5" height="1" fill="#509EE3"/>
  <rect x="3" y="9" width="4" height="1" fill="#509EE3"/>
  <rect x="25" y="9" width="4" height="1" fill="#509EE3"/>
  <rect x="4" y="10" width="2" height="1" fill="#509EE3"/>
  <rect x="26" y="10" width="2" height="1" fill="#509EE3"/>
  <rect x="4" y="11" width="3" height="1" fill="#509EE3"/>
  <rect x="9" y="11" width="3" height="1" fill="#509EE3"/>
  <rect x="20" y="11" width="3" height="1" fill="#509EE3"/>
  <rect x="25" y="11" width="3" height="1" fill="#509EE3"/>
  <rect x="3" y="12" width="10" height="1" fill="#509EE3"/>
  <rect x="19" y="12" width="5" height="1" fill="#509EE3"/>
  <rect x="24" y="12" width="1" height="1" fill="#519EE3"/>
  <rect x="25" y="12" width="4" height="1" fill="#509EE3"/>
  <rect x="3" y="13" width="10" height="1" fill="#509EE3"/>
  <rect x="19" y="13" width="10" height="1" fill="#509EE3"/>
  <rect x="3" y="14" width="10" height="1" fill="#509EE3"/>
  <rect x="19" y="14" width="10" height="1" fill="#509EE3"/>
  <rect x="3" y="15" width="4" height="1" fill="#509EE3"/>
  <rect x="9" y="15" width="3" height="1" fill="#509EE3"/>
  <rect x="12" y="15" width="1" height="1" fill="#509EE4"/>
  <rect x="19" y="15" width="4" height="1" fill="#509EE3"/>
  <rect x="25" y="15" width="4" height="1" fill="#509EE3"/>
  <rect x="3" y="17" width="4" height="1" fill="#509EE3"/>
  <rect x="14" y="17" width="4" height="1" fill="#509EE3"/>
  <rect x="25" y="17" width="4" height="1" fill="#509EE3"/>
  <rect x="3" y="18" width="5" height="1" fill="#509EE3"/>
  <rect x="14" y="18" width="4" height="1" fill="#509EE3"/>
  <rect x="24" y="18" width="5" height="1" fill="#509EE3"/>
  <rect x="3" y="19" width="5" height="1" fill="#509EE3"/>
  <rect x="14" y="19" width="4" height="1" fill="#509EE3"/>
  <rect x="24" y="19" width="5" height="1" fill="#509EE3"/>
  <rect x="3" y="20" width="4" height="1" fill="#509EE3"/>
  <rect x="14" y="20" width="4" height="1" fill="#509EE3"/>
  <rect x="25" y="20" width="4" height="1" fill="#509EE3"/>
  <rect x="5" y="21" width="1" height="1" fill="#509EE3"/>
  <rect x="15" y="21" width="2" height="1" fill="#509EE3"/>
  <rect x="26" y="21" width="2" height="1" fill="#509EE3"/>
  <rect x="4" y="22" width="3" height="1" fill="#509EE3"/>
  <rect x="25" y="22" width="3" height="1" fill="#509EE3"/>
  <rect x="3" y="23" width="5" height="1" fill="#509EE3"/>
  <rect x="24" y="23" width="5" height="1" fill="#509EE3"/>
  <rect x="3" y="24" width="5" height="1" fill="#509EE3"/>
  <rect x="24" y="24" width="5" height="1" fill="#509EE3"/>
  <rect x="3" y="25" width="5" height="1" fill="#509EE3"/>
  <rect x="24" y="25" width="5" height="1" fill="#509EE3"/>
  <rect x="4" y="26" width="3" height="1" fill="#509EE3"/>
  <rect x="25" y="26" width="4" height="1" fill="#509EE3"/>
  </svg>
);

MetabaseColor.displayName = "MetabaseColor";
