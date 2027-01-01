import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const TurborepoColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="0" width="7" height="1" fill="#1E90FF"/>
  <rect x="14" y="0" width="1" height="1" fill="#208FFE"/>
  <rect x="15" y="0" width="4" height="1" fill="#1F8FFE"/>
  <rect x="5" y="1" width="9" height="1" fill="#1E90FF"/>
  <rect x="14" y="1" width="1" height="1" fill="#208FFE"/>
  <rect x="15" y="1" width="6" height="1" fill="#1F8FFE"/>
  <rect x="3" y="2" width="11" height="1" fill="#1E90FF"/>
  <rect x="14" y="2" width="1" height="1" fill="#208FFE"/>
  <rect x="15" y="2" width="8" height="1" fill="#1F8FFE"/>
  <rect x="3" y="3" width="5" height="1" fill="#1E90FF"/>
  <rect x="8" y="3" width="1" height="1" fill="#1E91FF"/>
  <rect x="17" y="3" width="7" height="1" fill="#1F8FFE"/>
  <rect x="4" y="4" width="2" height="1" fill="#1E90FF"/>
  <rect x="19" y="4" width="6" height="1" fill="#1F8FFE"/>
  <rect x="21" y="5" width="4" height="1" fill="#1F8FFE"/>
  <rect x="25" y="5" width="1" height="1" fill="#477BE0"/>
  <rect x="22" y="6" width="2" height="1" fill="#1F8FFE"/>
  <rect x="24" y="6" width="3" height="1" fill="#477BE0"/>
  <rect x="8" y="7" width="9" height="1" fill="#000000"/>
  <rect x="23" y="7" width="4" height="1" fill="#477BE0"/>
  <rect x="7" y="8" width="12" height="1" fill="#000000"/>
  <rect x="24" y="8" width="4" height="1" fill="#477BE0"/>
  <rect x="6" y="9" width="14" height="1" fill="#000000"/>
  <rect x="24" y="9" width="4" height="1" fill="#477BE0"/>
  <rect x="5" y="10" width="16" height="1" fill="#000000"/>
  <rect x="25" y="10" width="4" height="1" fill="#477BE0"/>
  <rect x="4" y="11" width="18" height="1" fill="#000000"/>
  <rect x="25" y="11" width="1" height="1" fill="#477BE0"/>
  <rect x="26" y="11" width="3" height="1" fill="#487BE0"/>
  <rect x="4" y="12" width="7" height="1" fill="#000000"/>
  <rect x="15" y="12" width="7" height="1" fill="#000000"/>
  <rect x="26" y="12" width="3" height="1" fill="#487BE0"/>
  <rect x="3" y="13" width="7" height="1" fill="#000000"/>
  <rect x="16" y="13" width="7" height="1" fill="#000000"/>
  <rect x="26" y="13" width="3" height="1" fill="#487BE0"/>
  <rect x="3" y="14" width="6" height="1" fill="#000000"/>
  <rect x="17" y="14" width="6" height="1" fill="#000000"/>
  <rect x="26" y="14" width="3" height="1" fill="#487BE0"/>
  <rect x="3" y="15" width="6" height="1" fill="#000000"/>
  <rect x="17" y="15" width="6" height="1" fill="#000000"/>
  <rect x="26" y="15" width="3" height="1" fill="#487BE0"/>
  <rect x="3" y="16" width="6" height="1" fill="#000000"/>
  <rect x="17" y="16" width="6" height="1" fill="#000000"/>
  <rect x="26" y="16" width="3" height="1" fill="#9454A6"/>
  <rect x="3" y="17" width="6" height="1" fill="#000000"/>
  <rect x="17" y="17" width="6" height="1" fill="#000000"/>
  <rect x="26" y="17" width="3" height="1" fill="#9454A6"/>
  <rect x="3" y="18" width="7" height="1" fill="#000000"/>
  <rect x="16" y="18" width="7" height="1" fill="#000000"/>
  <rect x="26" y="18" width="3" height="1" fill="#9454A6"/>
  <rect x="4" y="19" width="7" height="1" fill="#000000"/>
  <rect x="15" y="19" width="7" height="1" fill="#000000"/>
  <rect x="26" y="19" width="3" height="1" fill="#9454A6"/>
  <rect x="4" y="20" width="18" height="1" fill="#000000"/>
  <rect x="25" y="20" width="4" height="1" fill="#9454A6"/>
  <rect x="5" y="21" width="16" height="1" fill="#000000"/>
  <rect x="25" y="21" width="4" height="1" fill="#9454A6"/>
  <rect x="5" y="22" width="15" height="1" fill="#000000"/>
  <rect x="24" y="22" width="4" height="1" fill="#9454A6"/>
  <rect x="6" y="23" width="13" height="1" fill="#000000"/>
  <rect x="24" y="23" width="4" height="1" fill="#9454A6"/>
  <rect x="8" y="24" width="10" height="1" fill="#000000"/>
  <rect x="23" y="24" width="4" height="1" fill="#9454A6"/>
  <rect x="22" y="25" width="2" height="1" fill="#D23578"/>
  <rect x="24" y="25" width="3" height="1" fill="#9454A6"/>
  <rect x="21" y="26" width="3" height="1" fill="#D23578"/>
  <rect x="24" y="26" width="1" height="1" fill="#D23577"/>
  <rect x="25" y="26" width="1" height="1" fill="#9554A6"/>
  <rect x="4" y="27" width="3" height="1" fill="#DF2E6E"/>
  <rect x="19" y="27" width="6" height="1" fill="#D23577"/>
  <rect x="3" y="28" width="6" height="1" fill="#DF2E6E"/>
  <rect x="17" y="28" width="6" height="1" fill="#D33577"/>
  <rect x="23" y="28" width="1" height="1" fill="#D23577"/>
  <rect x="3" y="29" width="11" height="1" fill="#DF2E6E"/>
  <rect x="14" y="29" width="1" height="1" fill="#D33377"/>
  <rect x="15" y="29" width="2" height="1" fill="#D33477"/>
  <rect x="17" y="29" width="6" height="1" fill="#D33577"/>
  <rect x="5" y="30" width="9" height="1" fill="#DF2E6E"/>
  <rect x="14" y="30" width="1" height="1" fill="#D33377"/>
  <rect x="15" y="30" width="6" height="1" fill="#D33477"/>
  <rect x="7" y="31" width="7" height="1" fill="#DF2E6E"/>
  <rect x="14" y="31" width="1" height="1" fill="#D33377"/>
  <rect x="15" y="31" width="4" height="1" fill="#D33477"/>
  </svg>
);

TurborepoColor.displayName = "TurborepoColor";
