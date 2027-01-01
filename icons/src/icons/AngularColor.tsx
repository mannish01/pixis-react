import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AngularColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="3" height="1" fill="#FF31D9"/>
  <rect x="19" y="0" width="3" height="1" fill="#FF31D9"/>
  <rect x="8" y="1" width="4" height="1" fill="#FF31D9"/>
  <rect x="20" y="1" width="4" height="1" fill="#FF31D9"/>
  <rect x="5" y="2" width="1" height="1" fill="#FB25AD"/>
  <rect x="6" y="2" width="6" height="1" fill="#FF31D9"/>
  <rect x="20" y="2" width="6" height="1" fill="#FF31D9"/>
  <rect x="26" y="2" width="1" height="1" fill="#FD26B4"/>
  <rect x="3" y="3" width="8" height="1" fill="#FF31D9"/>
  <rect x="21" y="3" width="8" height="1" fill="#FF31D9"/>
  <rect x="1" y="4" width="10" height="1" fill="#FF31D9"/>
  <rect x="21" y="4" width="10" height="1" fill="#FF31D9"/>
  <rect x="0" y="5" width="11" height="1" fill="#FF31D9"/>
  <rect x="21" y="5" width="11" height="1" fill="#FF31D9"/>
  <rect x="0" y="6" width="10" height="1" fill="#FF31D9"/>
  <rect x="22" y="6" width="10" height="1" fill="#FF31D9"/>
  <rect x="1" y="7" width="9" height="1" fill="#FF31D9"/>
  <rect x="22" y="7" width="9" height="1" fill="#FF31D9"/>
  <rect x="1" y="8" width="8" height="1" fill="#FF31D9"/>
  <rect x="15" y="8" width="2" height="1" fill="#FF31D9"/>
  <rect x="23" y="8" width="8" height="1" fill="#FF31D9"/>
  <rect x="1" y="9" width="8" height="1" fill="#FF31D9"/>
  <rect x="15" y="9" width="2" height="1" fill="#FF31D9"/>
  <rect x="23" y="9" width="8" height="1" fill="#FF31D9"/>
  <rect x="1" y="10" width="7" height="1" fill="#FF31D9"/>
  <rect x="15" y="10" width="2" height="1" fill="#FF31D9"/>
  <rect x="24" y="10" width="7" height="1" fill="#FF31D9"/>
  <rect x="1" y="11" width="7" height="1" fill="#FF31D9"/>
  <rect x="14" y="11" width="4" height="1" fill="#FF31D9"/>
  <rect x="24" y="11" width="7" height="1" fill="#FF31D9"/>
  <rect x="1" y="12" width="6" height="1" fill="#FF31D9"/>
  <rect x="14" y="12" width="4" height="1" fill="#FF31D9"/>
  <rect x="25" y="12" width="6" height="1" fill="#FF31D9"/>
  <rect x="1" y="13" width="6" height="1" fill="#FF31D9"/>
  <rect x="13" y="13" width="6" height="1" fill="#FF31D9"/>
  <rect x="25" y="13" width="6" height="1" fill="#FF31D9"/>
  <rect x="1" y="14" width="5" height="1" fill="#FF31D9"/>
  <rect x="13" y="14" width="6" height="1" fill="#FF31D9"/>
  <rect x="26" y="14" width="5" height="1" fill="#FF31D9"/>
  <rect x="1" y="15" width="5" height="1" fill="#FF31D9"/>
  <rect x="12" y="15" width="1" height="1" fill="#FB229F"/>
  <rect x="13" y="15" width="6" height="1" fill="#FF31D9"/>
  <rect x="19" y="15" width="1" height="1" fill="#FB209F"/>
  <rect x="26" y="15" width="5" height="1" fill="#FF31D9"/>
  <rect x="1" y="16" width="4" height="1" fill="#FF31D9"/>
  <rect x="12" y="16" width="8" height="1" fill="#FF31D9"/>
  <rect x="27" y="16" width="4" height="1" fill="#FF31D9"/>
  <rect x="1" y="17" width="4" height="1" fill="#FF31D9"/>
  <rect x="12" y="17" width="8" height="1" fill="#FF31D9"/>
  <rect x="27" y="17" width="4" height="1" fill="#FF31D9"/>
  <rect x="1" y="18" width="3" height="1" fill="#FF31D9"/>
  <rect x="4" y="18" width="1" height="1" fill="#FD2BC0"/>
  <rect x="11" y="18" width="10" height="1" fill="#FF31D9"/>
  <rect x="27" y="18" width="1" height="1" fill="#FE2FD0"/>
  <rect x="28" y="18" width="3" height="1" fill="#FF31D9"/>
  <rect x="1" y="19" width="3" height="1" fill="#FF31D9"/>
  <rect x="28" y="19" width="3" height="1" fill="#FF31D9"/>
  <rect x="1" y="20" width="3" height="1" fill="#FF31D9"/>
  <rect x="28" y="20" width="3" height="1" fill="#FF31D9"/>
  <rect x="1" y="21" width="2" height="1" fill="#FF31D9"/>
  <rect x="29" y="21" width="2" height="1" fill="#FF31D9"/>
  <rect x="1" y="22" width="2" height="1" fill="#FF31D9"/>
  <rect x="29" y="22" width="2" height="1" fill="#FF31D9"/>
  <rect x="9" y="23" width="14" height="1" fill="#FF31D9"/>
  <rect x="9" y="24" width="14" height="1" fill="#FF31D9"/>
  <rect x="8" y="25" width="16" height="1" fill="#FF31D9"/>
  <rect x="8" y="26" width="16" height="1" fill="#FF31D9"/>
  <rect x="8" y="27" width="16" height="1" fill="#FF31D9"/>
  <rect x="9" y="28" width="14" height="1" fill="#FF31D9"/>
  <rect x="10" y="29" width="12" height="1" fill="#FF31D9"/>
  <rect x="12" y="30" width="8" height="1" fill="#FF31D9"/>
  <rect x="14" y="31" width="4" height="1" fill="#FF31D9"/>
  </svg>
);

AngularColor.displayName = "AngularColor";
