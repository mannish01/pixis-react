import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GitterColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="1" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="2" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="3" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="4" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="5" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="6" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="7" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="8" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="8" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="8" width="20" height="1" fill="#FB0766"/>
  <rect x="0" y="9" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="9" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="9" width="20" height="1" fill="#FB0766"/>
  <rect x="0" y="10" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="10" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="10" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="10" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="21" y="10" width="11" height="1" fill="#FB0766"/>
  <rect x="0" y="11" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="11" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="11" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="11" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="11" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="12" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="12" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="12" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="12" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="12" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="12" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="12" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="13" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="13" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="13" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="13" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="13" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="14" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="14" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="14" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="14" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="14" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="15" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="15" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="15" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="15" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="15" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="16" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="16" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="16" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="16" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="16" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="17" width="10" height="1" fill="#FB0766"/>
  <rect x="10" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="17" width="2" height="1" fill="#FB0766"/>
  <rect x="14" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="17" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="17" width="2" height="1" fill="#FB0766"/>
  <rect x="20" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="17" width="10" height="1" fill="#FB0766"/>
  <rect x="0" y="18" width="14" height="1" fill="#FB0766"/>
  <rect x="14" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="18" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="18" width="14" height="1" fill="#FB0766"/>
  <rect x="0" y="19" width="14" height="1" fill="#FB0766"/>
  <rect x="14" y="19" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="19" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="19" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="19" width="14" height="1" fill="#FB0766"/>
  <rect x="0" y="20" width="14" height="1" fill="#FB0766"/>
  <rect x="14" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="20" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="20" width="14" height="1" fill="#FB0766"/>
  <rect x="0" y="21" width="14" height="1" fill="#FB0766"/>
  <rect x="14" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="21" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="21" width="14" height="1" fill="#FB0766"/>
  <rect x="0" y="22" width="14" height="1" fill="#FB0766"/>
  <rect x="14" y="22" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="22" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="22" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="22" width="14" height="1" fill="#FB0766"/>
  <rect x="0" y="23" width="14" height="1" fill="#FB0766"/>
  <rect x="14" y="23" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="23" width="2" height="1" fill="#FB0766"/>
  <rect x="17" y="23" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="23" width="14" height="1" fill="#FB0766"/>
  <rect x="0" y="24" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="25" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="26" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="27" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="28" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="29" width="32" height="1" fill="#FB0766"/>
  <rect x="0" y="30" width="32" height="1" fill="#FA0766"/>
  <rect x="0" y="31" width="32" height="1" fill="#FA0766"/>
  </svg>
);

GitterColor.displayName = "GitterColor";
