import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const OpencodeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="0" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="1" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="2" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="3" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="4" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="5" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="6" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="7" width="7" height="1" fill="#211E1E"/>
  <rect x="22" y="7" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="8" width="7" height="1" fill="#211E1E"/>
  <rect x="22" y="8" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="9" width="7" height="1" fill="#211E1E"/>
  <rect x="22" y="9" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="10" width="7" height="1" fill="#211E1E"/>
  <rect x="22" y="10" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="11" width="7" height="1" fill="#211E1E"/>
  <rect x="22" y="11" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="12" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="12" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="12" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="13" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="13" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="13" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="14" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="14" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="14" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="15" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="15" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="15" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="16" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="16" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="16" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="17" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="17" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="17" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="18" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="18" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="18" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="19" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="19" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="19" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="20" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="20" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="20" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="21" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="21" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="21" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="22" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="22" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="22" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="23" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="23" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="23" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="24" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="24" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="24" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="25" width="7" height="1" fill="#211E1E"/>
  <rect x="10" y="25" width="12" height="1" fill="#CFCECD"/>
  <rect x="22" y="25" width="7" height="1" fill="#211E1E"/>
  <rect x="3" y="26" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="27" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="28" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="29" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="30" width="26" height="1" fill="#211E1E"/>
  <rect x="3" y="31" width="26" height="1" fill="#211E1E"/>
  </svg>
);

OpencodeColor.displayName = "OpencodeColor";
