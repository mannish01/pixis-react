import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const EtcdColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="0" width="2" height="1" fill="#419EDA"/>
  <rect x="21" y="0" width="2" height="1" fill="#419EDA"/>
  <rect x="7" y="1" width="4" height="1" fill="#419EDA"/>
  <rect x="15" y="1" width="2" height="1" fill="#419EDA"/>
  <rect x="21" y="1" width="4" height="1" fill="#419EDA"/>
  <rect x="5" y="2" width="1" height="1" fill="#409EDA"/>
  <rect x="6" y="2" width="5" height="1" fill="#419EDA"/>
  <rect x="13" y="2" width="6" height="1" fill="#419EDA"/>
  <rect x="21" y="2" width="6" height="1" fill="#419EDA"/>
  <rect x="4" y="3" width="24" height="1" fill="#419EDA"/>
  <rect x="3" y="4" width="26" height="1" fill="#419EDA"/>
  <rect x="3" y="5" width="26" height="1" fill="#419EDA"/>
  <rect x="4" y="6" width="24" height="1" fill="#419EDA"/>
  <rect x="5" y="7" width="22" height="1" fill="#419EDA"/>
  <rect x="4" y="8" width="10" height="1" fill="#419EDA"/>
  <rect x="18" y="8" width="9" height="1" fill="#419EDA"/>
  <rect x="4" y="9" width="9" height="1" fill="#419EDA"/>
  <rect x="19" y="9" width="9" height="1" fill="#419EDA"/>
  <rect x="3" y="10" width="8" height="1" fill="#419EDA"/>
  <rect x="21" y="10" width="8" height="1" fill="#419EDA"/>
  <rect x="3" y="11" width="7" height="1" fill="#419EDA"/>
  <rect x="22" y="11" width="7" height="1" fill="#419EDA"/>
  <rect x="3" y="12" width="6" height="1" fill="#419EDA"/>
  <rect x="10" y="12" width="1" height="1" fill="#429ED9"/>
  <rect x="11" y="12" width="4" height="1" fill="#419EDA"/>
  <rect x="17" y="12" width="4" height="1" fill="#419EDA"/>
  <rect x="21" y="12" width="1" height="1" fill="#419FDA"/>
  <rect x="23" y="12" width="6" height="1" fill="#419EDA"/>
  <rect x="3" y="13" width="6" height="1" fill="#419EDA"/>
  <rect x="10" y="13" width="5" height="1" fill="#419EDA"/>
  <rect x="17" y="13" width="5" height="1" fill="#419EDA"/>
  <rect x="23" y="13" width="6" height="1" fill="#419EDA"/>
  <rect x="3" y="14" width="6" height="1" fill="#419EDA"/>
  <rect x="10" y="14" width="5" height="1" fill="#419EDA"/>
  <rect x="17" y="14" width="5" height="1" fill="#419EDA"/>
  <rect x="23" y="14" width="6" height="1" fill="#419EDA"/>
  <rect x="3" y="15" width="6" height="1" fill="#419EDA"/>
  <rect x="10" y="15" width="5" height="1" fill="#419EDA"/>
  <rect x="17" y="15" width="5" height="1" fill="#419EDA"/>
  <rect x="23" y="15" width="6" height="1" fill="#419EDA"/>
  <rect x="0" y="16" width="9" height="1" fill="#419EDA"/>
  <rect x="11" y="16" width="3" height="1" fill="#419EDA"/>
  <rect x="18" y="16" width="3" height="1" fill="#419EDA"/>
  <rect x="23" y="16" width="9" height="1" fill="#419EDA"/>
  <rect x="0" y="17" width="9" height="1" fill="#419EDA"/>
  <rect x="9" y="17" width="1" height="1" fill="#419FDA"/>
  <rect x="22" y="17" width="10" height="1" fill="#419EDA"/>
  <rect x="0" y="18" width="10" height="1" fill="#419EDA"/>
  <rect x="22" y="18" width="10" height="1" fill="#419EDA"/>
  <rect x="0" y="19" width="10" height="1" fill="#419EDA"/>
  <rect x="22" y="19" width="10" height="1" fill="#419EDA"/>
  <rect x="0" y="20" width="11" height="1" fill="#419EDA"/>
  <rect x="21" y="20" width="11" height="1" fill="#419EDA"/>
  <rect x="0" y="21" width="1" height="1" fill="#419DDB"/>
  <rect x="1" y="21" width="10" height="1" fill="#419EDA"/>
  <rect x="21" y="21" width="10" height="1" fill="#419EDA"/>
  <rect x="1" y="22" width="30" height="1" fill="#419EDA"/>
  <rect x="1" y="23" width="3" height="1" fill="#419EDA"/>
  <rect x="5" y="23" width="1" height="1" fill="#429EDA"/>
  <rect x="6" y="23" width="20" height="1" fill="#419EDA"/>
  <rect x="28" y="23" width="3" height="1" fill="#419EDA"/>
  <rect x="6" y="24" width="20" height="1" fill="#419EDA"/>
  <rect x="7" y="25" width="18" height="1" fill="#419EDA"/>
  <rect x="7" y="26" width="18" height="1" fill="#419EDA"/>
  <rect x="10" y="27" width="12" height="1" fill="#419EDA"/>
  <rect x="12" y="28" width="8" height="1" fill="#419EDA"/>
  <rect x="12" y="29" width="8" height="1" fill="#419EDA"/>
  <rect x="12" y="30" width="8" height="1" fill="#419EDA"/>
  <rect x="12" y="31" width="8" height="1" fill="#419EDA"/>
  </svg>
);

EtcdColor.displayName = "EtcdColor";
