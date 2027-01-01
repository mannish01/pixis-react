import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MaterialUiColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="2" width="3" height="1" fill="#007FFF"/>
  <rect x="20" y="2" width="3" height="1" fill="#007FFF"/>
  <rect x="29" y="2" width="3" height="1" fill="#007FFF"/>
  <rect x="0" y="3" width="5" height="1" fill="#007FFF"/>
  <rect x="18" y="3" width="5" height="1" fill="#007FFF"/>
  <rect x="27" y="3" width="1" height="1" fill="#0080FF"/>
  <rect x="28" y="3" width="4" height="1" fill="#007FFF"/>
  <rect x="0" y="4" width="7" height="1" fill="#007FFF"/>
  <rect x="16" y="4" width="7" height="1" fill="#007FFF"/>
  <rect x="27" y="4" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="5" width="8" height="1" fill="#007FFF"/>
  <rect x="15" y="5" width="8" height="1" fill="#007FFF"/>
  <rect x="27" y="5" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="6" width="10" height="1" fill="#007FFF"/>
  <rect x="13" y="6" width="10" height="1" fill="#007FFF"/>
  <rect x="27" y="6" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="7" width="23" height="1" fill="#007FFF"/>
  <rect x="27" y="7" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="8" width="23" height="1" fill="#007FFF"/>
  <rect x="27" y="8" width="3" height="1" fill="#007FFF"/>
  <rect x="30" y="8" width="1" height="1" fill="#0080FF"/>
  <rect x="0" y="9" width="23" height="1" fill="#007FFF"/>
  <rect x="0" y="10" width="23" height="1" fill="#007FFF"/>
  <rect x="0" y="11" width="5" height="1" fill="#007FFF"/>
  <rect x="7" y="11" width="9" height="1" fill="#007FFF"/>
  <rect x="18" y="11" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="12" width="5" height="1" fill="#007FFF"/>
  <rect x="9" y="12" width="5" height="1" fill="#007FFF"/>
  <rect x="18" y="12" width="5" height="1" fill="#007FFF"/>
  <rect x="30" y="12" width="2" height="1" fill="#007FFF"/>
  <rect x="0" y="13" width="5" height="1" fill="#007FFF"/>
  <rect x="10" y="13" width="2" height="1" fill="#007FFF"/>
  <rect x="18" y="13" width="5" height="1" fill="#007FFF"/>
  <rect x="28" y="13" width="4" height="1" fill="#007FFF"/>
  <rect x="0" y="14" width="5" height="1" fill="#007FFF"/>
  <rect x="18" y="14" width="5" height="1" fill="#007FFF"/>
  <rect x="27" y="14" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="15" width="5" height="1" fill="#007FFF"/>
  <rect x="17" y="15" width="6" height="1" fill="#007FFF"/>
  <rect x="27" y="15" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="16" width="5" height="1" fill="#007FFF"/>
  <rect x="15" y="16" width="8" height="1" fill="#007FFF"/>
  <rect x="27" y="16" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="17" width="5" height="1" fill="#007FFF"/>
  <rect x="14" y="17" width="9" height="1" fill="#007FFF"/>
  <rect x="27" y="17" width="5" height="1" fill="#007FFF"/>
  <rect x="0" y="18" width="5" height="1" fill="#007FFF"/>
  <rect x="12" y="18" width="11" height="1" fill="#007FFF"/>
  <rect x="27" y="18" width="5" height="1" fill="#007FFF"/>
  <rect x="1" y="19" width="4" height="1" fill="#007FFF"/>
  <rect x="11" y="19" width="11" height="1" fill="#007FFF"/>
  <rect x="27" y="19" width="5" height="1" fill="#007FFF"/>
  <rect x="3" y="20" width="2" height="1" fill="#007FFF"/>
  <rect x="11" y="20" width="9" height="1" fill="#007FFF"/>
  <rect x="27" y="20" width="5" height="1" fill="#007FFF"/>
  <rect x="11" y="21" width="7" height="1" fill="#007FFF"/>
  <rect x="25" y="21" width="7" height="1" fill="#007FFF"/>
  <rect x="11" y="22" width="7" height="1" fill="#007FFF"/>
  <rect x="23" y="22" width="9" height="1" fill="#007FFF"/>
  <rect x="11" y="23" width="9" height="1" fill="#007FFF"/>
  <rect x="21" y="23" width="1" height="1" fill="#0080FF"/>
  <rect x="22" y="23" width="10" height="1" fill="#007FFF"/>
  <rect x="11" y="24" width="20" height="1" fill="#007FFF"/>
  <rect x="11" y="25" width="19" height="1" fill="#007FFF"/>
  <rect x="13" y="26" width="15" height="1" fill="#007FFF"/>
  <rect x="15" y="27" width="11" height="1" fill="#007FFF"/>
  <rect x="17" y="28" width="7" height="1" fill="#007FFF"/>
  <rect x="18" y="29" width="5" height="1" fill="#007FFF"/>
  </svg>
);

MaterialUiColor.displayName = "MaterialUiColor";
