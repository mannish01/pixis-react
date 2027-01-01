import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const PostcssColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="0" width="14" height="1" fill="#DD3735"/>
  <rect x="7" y="1" width="18" height="1" fill="#DD3735"/>
  <rect x="6" y="2" width="5" height="1" fill="#DD3735"/>
  <rect x="13" y="2" width="5" height="1" fill="#DD3735"/>
  <rect x="21" y="2" width="6" height="1" fill="#DD3735"/>
  <rect x="4" y="3" width="5" height="1" fill="#DD3735"/>
  <rect x="12" y="3" width="3" height="1" fill="#DD3735"/>
  <rect x="16" y="3" width="3" height="1" fill="#DD3735"/>
  <rect x="23" y="3" width="5" height="1" fill="#DD3735"/>
  <rect x="3" y="4" width="1" height="1" fill="#DC3736"/>
  <rect x="4" y="4" width="3" height="1" fill="#DD3735"/>
  <rect x="11" y="4" width="3" height="1" fill="#DD3735"/>
  <rect x="17" y="4" width="3" height="1" fill="#DD3735"/>
  <rect x="25" y="4" width="4" height="1" fill="#DD3735"/>
  <rect x="3" y="5" width="3" height="1" fill="#DD3735"/>
  <rect x="11" y="5" width="3" height="1" fill="#DD3735"/>
  <rect x="17" y="5" width="3" height="1" fill="#DD3735"/>
  <rect x="26" y="5" width="4" height="1" fill="#DD3735"/>
  <rect x="2" y="6" width="3" height="1" fill="#DD3735"/>
  <rect x="10" y="6" width="3" height="1" fill="#DD3735"/>
  <rect x="18" y="6" width="3" height="1" fill="#DD3735"/>
  <rect x="27" y="6" width="3" height="1" fill="#DD3735"/>
  <rect x="1" y="7" width="3" height="1" fill="#DD3735"/>
  <rect x="9" y="7" width="3" height="1" fill="#DD3735"/>
  <rect x="19" y="7" width="3" height="1" fill="#DD3735"/>
  <rect x="28" y="7" width="3" height="1" fill="#DD3735"/>
  <rect x="1" y="8" width="3" height="1" fill="#DD3735"/>
  <rect x="9" y="8" width="2" height="1" fill="#DD3735"/>
  <rect x="19" y="8" width="4" height="1" fill="#DD3735"/>
  <rect x="28" y="8" width="3" height="1" fill="#DD3735"/>
  <rect x="0" y="9" width="3" height="1" fill="#DD3735"/>
  <rect x="8" y="9" width="16" height="1" fill="#DD3735"/>
  <rect x="29" y="9" width="3" height="1" fill="#DD3735"/>
  <rect x="0" y="10" width="3" height="1" fill="#DD3735"/>
  <rect x="7" y="10" width="17" height="1" fill="#DD3735"/>
  <rect x="29" y="10" width="3" height="1" fill="#DD3735"/>
  <rect x="0" y="11" width="2" height="1" fill="#DD3735"/>
  <rect x="6" y="11" width="1" height="1" fill="#DD3635"/>
  <rect x="7" y="11" width="4" height="1" fill="#DD3735"/>
  <rect x="12" y="11" width="13" height="1" fill="#DD3735"/>
  <rect x="30" y="11" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="12" width="2" height="1" fill="#DD3735"/>
  <rect x="6" y="12" width="2" height="1" fill="#DD3735"/>
  <rect x="9" y="12" width="5" height="1" fill="#DD3735"/>
  <rect x="18" y="12" width="7" height="1" fill="#DD3735"/>
  <rect x="30" y="12" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="13" width="2" height="1" fill="#DD3735"/>
  <rect x="5" y="13" width="2" height="1" fill="#DD3735"/>
  <rect x="9" y="13" width="4" height="1" fill="#DD3735"/>
  <rect x="19" y="13" width="7" height="1" fill="#DD3735"/>
  <rect x="30" y="13" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="14" width="1" height="1" fill="#DD3735"/>
  <rect x="4" y="14" width="2" height="1" fill="#DD3735"/>
  <rect x="9" y="14" width="3" height="1" fill="#DD3735"/>
  <rect x="20" y="14" width="7" height="1" fill="#DD3735"/>
  <rect x="30" y="14" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="15" width="1" height="1" fill="#DD3735"/>
  <rect x="3" y="15" width="2" height="1" fill="#DD3735"/>
  <rect x="9" y="15" width="3" height="1" fill="#DD3735"/>
  <rect x="20" y="15" width="7" height="1" fill="#DD3735"/>
  <rect x="30" y="15" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="16" width="2" height="1" fill="#DD3735"/>
  <rect x="3" y="16" width="2" height="1" fill="#DD3735"/>
  <rect x="8" y="16" width="3" height="1" fill="#DD3735"/>
  <rect x="20" y="16" width="4" height="1" fill="#DD3735"/>
  <rect x="25" y="16" width="3" height="1" fill="#DD3735"/>
  <rect x="30" y="16" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="17" width="2" height="1" fill="#DD3735"/>
  <rect x="8" y="17" width="3" height="1" fill="#DD3735"/>
  <rect x="20" y="17" width="4" height="1" fill="#DD3735"/>
  <rect x="26" y="17" width="3" height="1" fill="#DD3735"/>
  <rect x="30" y="17" width="2" height="1" fill="#DD3735"/>
  <rect x="0" y="18" width="2" height="1" fill="#DD3735"/>
  <rect x="9" y="18" width="3" height="1" fill="#DD3735"/>
  <rect x="20" y="18" width="4" height="1" fill="#DD3735"/>
  <rect x="26" y="18" width="6" height="1" fill="#DD3735"/>
  <rect x="1" y="19" width="1" height="1" fill="#DD3735"/>
  <rect x="9" y="19" width="3" height="1" fill="#DD3735"/>
  <rect x="19" y="19" width="5" height="1" fill="#DD3735"/>
  <rect x="27" y="19" width="5" height="1" fill="#DD3735"/>
  <rect x="8" y="20" width="5" height="1" fill="#DD3735"/>
  <rect x="18" y="20" width="6" height="1" fill="#DD3735"/>
  <rect x="28" y="20" width="4" height="1" fill="#DD3735"/>
  <rect x="8" y="21" width="3" height="1" fill="#DD3735"/>
  <rect x="12" y="21" width="9" height="1" fill="#DD3735"/>
  <rect x="22" y="21" width="2" height="1" fill="#DD3735"/>
  <rect x="26" y="21" width="1" height="1" fill="#DD3635"/>
  <rect x="27" y="21" width="1" height="1" fill="#DD3835"/>
  <rect x="28" y="21" width="4" height="1" fill="#DD3735"/>
  <rect x="1" y="22" width="31" height="1" fill="#DD3735"/>
  <rect x="1" y="23" width="19" height="1" fill="#DD3735"/>
  <rect x="28" y="23" width="3" height="1" fill="#DD3735"/>
  <rect x="3" y="24" width="1" height="1" fill="#DD3735"/>
  <rect x="4" y="24" width="1" height="1" fill="#DD3734"/>
  <rect x="27" y="24" width="3" height="1" fill="#DD3735"/>
  <rect x="3" y="25" width="3" height="1" fill="#DD3735"/>
  <rect x="26" y="25" width="4" height="1" fill="#DD3735"/>
  <rect x="3" y="26" width="4" height="1" fill="#DD3735"/>
  <rect x="25" y="26" width="4" height="1" fill="#DD3735"/>
  <rect x="4" y="27" width="4" height="1" fill="#DD3735"/>
  <rect x="24" y="27" width="4" height="1" fill="#DD3735"/>
  <rect x="5" y="28" width="5" height="1" fill="#DD3735"/>
  <rect x="22" y="28" width="5" height="1" fill="#DD3735"/>
  <rect x="7" y="29" width="6" height="1" fill="#DD3735"/>
  <rect x="20" y="29" width="6" height="1" fill="#DD3735"/>
  <rect x="8" y="30" width="16" height="1" fill="#DD3735"/>
  <rect x="11" y="31" width="10" height="1" fill="#DD3735"/>
  <rect x="21" y="31" width="1" height="1" fill="#DD3734"/>
  </svg>
);

PostcssColor.displayName = "PostcssColor";
