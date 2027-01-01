import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AsyncApiColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="4" y="0" width="20" height="1" fill="#7C61EB"/>
  <rect x="24" y="0" width="4" height="1" fill="#7C62EB"/>
  <rect x="2" y="1" width="23" height="1" fill="#7C61EB"/>
  <rect x="25" y="1" width="5" height="1" fill="#7C62EB"/>
  <rect x="1" y="2" width="25" height="1" fill="#7C61EB"/>
  <rect x="26" y="2" width="5" height="1" fill="#7C62EB"/>
  <rect x="1" y="3" width="26" height="1" fill="#7C61EB"/>
  <rect x="27" y="3" width="4" height="1" fill="#7C62EB"/>
  <rect x="0" y="4" width="28" height="1" fill="#7C61EB"/>
  <rect x="28" y="4" width="4" height="1" fill="#7C62EB"/>
  <rect x="0" y="5" width="29" height="1" fill="#7C61EB"/>
  <rect x="29" y="5" width="3" height="1" fill="#7C62EB"/>
  <rect x="0" y="6" width="13" height="1" fill="#7C61EB"/>
  <rect x="13" y="6" width="6" height="1" fill="#FFFFFF"/>
  <rect x="19" y="6" width="11" height="1" fill="#7C61EB"/>
  <rect x="30" y="6" width="2" height="1" fill="#7C62EB"/>
  <rect x="0" y="7" width="11" height="1" fill="#7C61EB"/>
  <rect x="11" y="7" width="10" height="1" fill="#FFFFFF"/>
  <rect x="21" y="7" width="10" height="1" fill="#7C61EB"/>
  <rect x="31" y="7" width="1" height="1" fill="#7C62EB"/>
  <rect x="0" y="8" width="1" height="1" fill="#7C60EB"/>
  <rect x="1" y="8" width="9" height="1" fill="#7C61EB"/>
  <rect x="10" y="8" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="8" width="8" height="1" fill="#7C61EB"/>
  <rect x="20" y="8" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="8" width="10" height="1" fill="#7C61EB"/>
  <rect x="0" y="9" width="2" height="1" fill="#7C60EB"/>
  <rect x="2" y="9" width="7" height="1" fill="#7C61EB"/>
  <rect x="9" y="9" width="2" height="1" fill="#FFFFFF"/>
  <rect x="11" y="9" width="10" height="1" fill="#7C61EB"/>
  <rect x="21" y="9" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="9" width="9" height="1" fill="#7C61EB"/>
  <rect x="0" y="10" width="1" height="1" fill="#7D60EB"/>
  <rect x="1" y="10" width="2" height="1" fill="#7C60EB"/>
  <rect x="3" y="10" width="6" height="1" fill="#7C61EB"/>
  <rect x="9" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="11" y="10" width="10" height="1" fill="#7C61EB"/>
  <rect x="21" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="10" width="9" height="1" fill="#7C61EB"/>
  <rect x="0" y="11" width="2" height="1" fill="#7D60EB"/>
  <rect x="2" y="11" width="2" height="1" fill="#7C60EB"/>
  <rect x="4" y="11" width="5" height="1" fill="#7C61EB"/>
  <rect x="9" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="11" width="12" height="1" fill="#7C61EB"/>
  <rect x="22" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="11" width="9" height="1" fill="#7C61EB"/>
  <rect x="0" y="12" width="3" height="1" fill="#7D60EB"/>
  <rect x="3" y="12" width="2" height="1" fill="#7C60EB"/>
  <rect x="5" y="12" width="27" height="1" fill="#7C61EB"/>
  <rect x="0" y="13" width="4" height="1" fill="#7D60EB"/>
  <rect x="4" y="13" width="2" height="1" fill="#7C60EB"/>
  <rect x="6" y="13" width="4" height="1" fill="#7C61EB"/>
  <rect x="10" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="11" y="13" width="4" height="1" fill="#7C61EB"/>
  <rect x="15" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="16" y="13" width="16" height="1" fill="#7C61EB"/>
  <rect x="0" y="14" width="5" height="1" fill="#7D60EB"/>
  <rect x="5" y="14" width="2" height="1" fill="#7C60EB"/>
  <rect x="7" y="14" width="3" height="1" fill="#7C61EB"/>
  <rect x="10" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="13" y="14" width="2" height="1" fill="#7C61EB"/>
  <rect x="15" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="18" y="14" width="14" height="1" fill="#7C61EB"/>
  <rect x="0" y="15" width="6" height="1" fill="#7D60EB"/>
  <rect x="6" y="15" width="2" height="1" fill="#7C60EB"/>
  <rect x="8" y="15" width="4" height="1" fill="#7C61EB"/>
  <rect x="12" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="15" width="2" height="1" fill="#7C61EB"/>
  <rect x="16" y="15" width="3" height="1" fill="#FFFFFF"/>
  <rect x="19" y="15" width="13" height="1" fill="#7C61EB"/>
  <rect x="0" y="16" width="7" height="1" fill="#7D60EB"/>
  <rect x="7" y="16" width="2" height="1" fill="#7C60EB"/>
  <rect x="9" y="16" width="4" height="1" fill="#7C61EB"/>
  <rect x="13" y="16" width="3" height="1" fill="#FFFFFF"/>
  <rect x="16" y="16" width="2" height="1" fill="#7C61EB"/>
  <rect x="18" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="20" y="16" width="12" height="1" fill="#7C61EB"/>
  <rect x="0" y="17" width="8" height="1" fill="#7D60EB"/>
  <rect x="8" y="17" width="2" height="1" fill="#7C60EB"/>
  <rect x="10" y="17" width="4" height="1" fill="#7C61EB"/>
  <rect x="14" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="17" y="17" width="2" height="1" fill="#7C61EB"/>
  <rect x="19" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="22" y="17" width="10" height="1" fill="#7C61EB"/>
  <rect x="0" y="18" width="9" height="1" fill="#7D60EB"/>
  <rect x="9" y="18" width="2" height="1" fill="#7C60EB"/>
  <rect x="11" y="18" width="5" height="1" fill="#7C61EB"/>
  <rect x="16" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="18" width="4" height="1" fill="#7C61EB"/>
  <rect x="21" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="22" y="18" width="10" height="1" fill="#7C61EB"/>
  <rect x="0" y="19" width="10" height="1" fill="#7D60EB"/>
  <rect x="10" y="19" width="2" height="1" fill="#7C60EB"/>
  <rect x="12" y="19" width="20" height="1" fill="#7C61EB"/>
  <rect x="0" y="20" width="9" height="1" fill="#7D60EB"/>
  <rect x="9" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="20" width="1" height="1" fill="#7D60EB"/>
  <rect x="11" y="20" width="2" height="1" fill="#7C60EB"/>
  <rect x="13" y="20" width="9" height="1" fill="#7C61EB"/>
  <rect x="22" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="20" width="9" height="1" fill="#7C61EB"/>
  <rect x="0" y="21" width="9" height="1" fill="#7D60EB"/>
  <rect x="9" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="11" y="21" width="1" height="1" fill="#7D60EB"/>
  <rect x="12" y="21" width="2" height="1" fill="#7C60EB"/>
  <rect x="14" y="21" width="7" height="1" fill="#7C61EB"/>
  <rect x="21" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="21" width="9" height="1" fill="#7C61EB"/>
  <rect x="0" y="22" width="9" height="1" fill="#7D60EB"/>
  <rect x="9" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="11" y="22" width="2" height="1" fill="#7D60EB"/>
  <rect x="13" y="22" width="2" height="1" fill="#7C60EB"/>
  <rect x="15" y="22" width="6" height="1" fill="#7C61EB"/>
  <rect x="21" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="22" width="9" height="1" fill="#7C61EB"/>
  <rect x="0" y="23" width="10" height="1" fill="#7D60EB"/>
  <rect x="10" y="23" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="23" width="2" height="1" fill="#7D60EB"/>
  <rect x="14" y="23" width="2" height="1" fill="#7C60EB"/>
  <rect x="16" y="23" width="4" height="1" fill="#7C61EB"/>
  <rect x="20" y="23" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="23" width="10" height="1" fill="#7C61EB"/>
  <rect x="0" y="24" width="11" height="1" fill="#7D60EB"/>
  <rect x="11" y="24" width="10" height="1" fill="#FFFFFF"/>
  <rect x="21" y="24" width="11" height="1" fill="#7C61EB"/>
  <rect x="0" y="25" width="13" height="1" fill="#7D60EB"/>
  <rect x="13" y="25" width="6" height="1" fill="#FFFFFF"/>
  <rect x="19" y="25" width="13" height="1" fill="#7C61EB"/>
  <rect x="0" y="26" width="18" height="1" fill="#7D60EB"/>
  <rect x="18" y="26" width="1" height="1" fill="#7C60EB"/>
  <rect x="19" y="26" width="13" height="1" fill="#7C61EB"/>
  <rect x="0" y="27" width="19" height="1" fill="#7D60EB"/>
  <rect x="19" y="27" width="1" height="1" fill="#7C60EB"/>
  <rect x="20" y="27" width="12" height="1" fill="#7C61EB"/>
  <rect x="1" y="28" width="19" height="1" fill="#7D60EB"/>
  <rect x="20" y="28" width="1" height="1" fill="#7C60EB"/>
  <rect x="21" y="28" width="10" height="1" fill="#7C61EB"/>
  <rect x="1" y="29" width="20" height="1" fill="#7D60EB"/>
  <rect x="21" y="29" width="1" height="1" fill="#7C60EB"/>
  <rect x="22" y="29" width="9" height="1" fill="#7C61EB"/>
  <rect x="2" y="30" width="20" height="1" fill="#7D60EB"/>
  <rect x="22" y="30" width="1" height="1" fill="#7C60EB"/>
  <rect x="23" y="30" width="7" height="1" fill="#7C61EB"/>
  <rect x="4" y="31" width="18" height="1" fill="#7D60EB"/>
  <rect x="22" y="31" width="2" height="1" fill="#7C60EB"/>
  <rect x="24" y="31" width="4" height="1" fill="#7C61EB"/>
  </svg>
);

AsyncApiColor.displayName = "AsyncApiColor";
