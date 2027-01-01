import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MedusaColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1" fill="#7130DF"/>
  <rect x="10" y="1" width="12" height="1" fill="#7130DF"/>
  <rect x="8" y="2" width="16" height="1" fill="#7130DF"/>
  <rect x="7" y="3" width="18" height="1" fill="#7130DF"/>
  <rect x="5" y="4" width="3" height="1" fill="#7030DF"/>
  <rect x="8" y="4" width="19" height="1" fill="#7130DF"/>
  <rect x="3" y="5" width="5" height="1" fill="#7030DF"/>
  <rect x="8" y="5" width="21" height="1" fill="#7130DF"/>
  <rect x="2" y="6" width="6" height="1" fill="#7030DF"/>
  <rect x="8" y="6" width="22" height="1" fill="#7130DF"/>
  <rect x="2" y="7" width="6" height="1" fill="#7030DF"/>
  <rect x="8" y="7" width="22" height="1" fill="#7130DF"/>
  <rect x="1" y="8" width="8" height="1" fill="#7030DF"/>
  <rect x="9" y="8" width="22" height="1" fill="#7130DF"/>
  <rect x="1" y="9" width="8" height="1" fill="#7030DF"/>
  <rect x="9" y="9" width="5" height="1" fill="#7130DF"/>
  <rect x="18" y="9" width="13" height="1" fill="#7130DF"/>
  <rect x="1" y="10" width="8" height="1" fill="#7030DF"/>
  <rect x="9" y="10" width="3" height="1" fill="#7130DF"/>
  <rect x="20" y="10" width="11" height="1" fill="#7130DF"/>
  <rect x="1" y="11" width="9" height="1" fill="#7030DF"/>
  <rect x="10" y="11" width="1" height="1" fill="#7130DF"/>
  <rect x="21" y="11" width="10" height="1" fill="#7130DF"/>
  <rect x="1" y="12" width="9" height="1" fill="#7030DF"/>
  <rect x="22" y="12" width="9" height="1" fill="#7130DF"/>
  <rect x="1" y="13" width="8" height="1" fill="#7030DF"/>
  <rect x="22" y="13" width="9" height="1" fill="#7130DF"/>
  <rect x="1" y="14" width="8" height="1" fill="#7030DF"/>
  <rect x="23" y="14" width="8" height="1" fill="#7130DF"/>
  <rect x="1" y="15" width="8" height="1" fill="#7030DF"/>
  <rect x="23" y="15" width="8" height="1" fill="#7130DF"/>
  <rect x="1" y="16" width="8" height="1" fill="#7030DF"/>
  <rect x="23" y="16" width="8" height="1" fill="#7130DF"/>
  <rect x="1" y="17" width="8" height="1" fill="#7030DF"/>
  <rect x="23" y="17" width="8" height="1" fill="#7130DF"/>
  <rect x="1" y="18" width="8" height="1" fill="#7030DF"/>
  <rect x="22" y="18" width="9" height="1" fill="#7130DF"/>
  <rect x="1" y="19" width="9" height="1" fill="#7030DF"/>
  <rect x="22" y="19" width="9" height="1" fill="#7130DF"/>
  <rect x="1" y="20" width="10" height="1" fill="#7030DF"/>
  <rect x="21" y="20" width="10" height="1" fill="#7130DF"/>
  <rect x="1" y="21" width="11" height="1" fill="#7030DF"/>
  <rect x="20" y="21" width="11" height="1" fill="#7130DF"/>
  <rect x="1" y="22" width="11" height="1" fill="#7030DF"/>
  <rect x="12" y="22" width="2" height="1" fill="#7130DF"/>
  <rect x="18" y="22" width="13" height="1" fill="#7130DF"/>
  <rect x="1" y="23" width="12" height="1" fill="#7030DF"/>
  <rect x="13" y="23" width="18" height="1" fill="#7130DF"/>
  <rect x="2" y="24" width="11" height="1" fill="#7030DF"/>
  <rect x="13" y="24" width="17" height="1" fill="#7130DF"/>
  <rect x="2" y="25" width="11" height="1" fill="#7030DF"/>
  <rect x="13" y="25" width="17" height="1" fill="#7130DF"/>
  <rect x="3" y="26" width="10" height="1" fill="#7030DF"/>
  <rect x="13" y="26" width="16" height="1" fill="#7130DF"/>
  <rect x="5" y="27" width="9" height="1" fill="#7030DF"/>
  <rect x="14" y="27" width="13" height="1" fill="#7130DF"/>
  <rect x="7" y="28" width="7" height="1" fill="#7030DF"/>
  <rect x="14" y="28" width="11" height="1" fill="#7130DF"/>
  <rect x="8" y="29" width="6" height="1" fill="#7030DF"/>
  <rect x="14" y="29" width="10" height="1" fill="#7130DF"/>
  <rect x="10" y="30" width="4" height="1" fill="#7030DF"/>
  <rect x="14" y="30" width="8" height="1" fill="#7130DF"/>
  <rect x="12" y="31" width="2" height="1" fill="#7030DF"/>
  <rect x="14" y="31" width="6" height="1" fill="#7130DF"/>
  </svg>
);

MedusaColor.displayName = "MedusaColor";
