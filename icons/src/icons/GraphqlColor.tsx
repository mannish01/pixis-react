import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GraphqlColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="6" height="1" fill="#E535AB"/>
  <rect x="13" y="1" width="6" height="1" fill="#E535AB"/>
  <rect x="13" y="2" width="6" height="1" fill="#E535AB"/>
  <rect x="12" y="3" width="8" height="1" fill="#E535AB"/>
  <rect x="11" y="4" width="10" height="1" fill="#E535AB"/>
  <rect x="9" y="5" width="14" height="1" fill="#E535AB"/>
  <rect x="3" y="6" width="12" height="1" fill="#E535AB"/>
  <rect x="17" y="6" width="8" height="1" fill="#E535AB"/>
  <rect x="25" y="6" width="1" height="1" fill="#E636AA"/>
  <rect x="26" y="6" width="3" height="1" fill="#E535AB"/>
  <rect x="2" y="7" width="9" height="1" fill="#E535AB"/>
  <rect x="12" y="7" width="3" height="1" fill="#E535AB"/>
  <rect x="17" y="7" width="3" height="1" fill="#E535AB"/>
  <rect x="21" y="7" width="9" height="1" fill="#E535AB"/>
  <rect x="1" y="8" width="8" height="1" fill="#E535AB"/>
  <rect x="11" y="8" width="3" height="1" fill="#E535AB"/>
  <rect x="18" y="8" width="3" height="1" fill="#E535AB"/>
  <rect x="23" y="8" width="8" height="1" fill="#E535AB"/>
  <rect x="1" y="9" width="7" height="1" fill="#E535AB"/>
  <rect x="11" y="9" width="3" height="1" fill="#E535AB"/>
  <rect x="18" y="9" width="3" height="1" fill="#E535AB"/>
  <rect x="24" y="9" width="7" height="1" fill="#E535AB"/>
  <rect x="1" y="10" width="7" height="1" fill="#E535AB"/>
  <rect x="10" y="10" width="3" height="1" fill="#E535AB"/>
  <rect x="19" y="10" width="3" height="1" fill="#E535AB"/>
  <rect x="24" y="10" width="7" height="1" fill="#E535AB"/>
  <rect x="2" y="11" width="5" height="1" fill="#E535AB"/>
  <rect x="9" y="11" width="1" height="1" fill="#E534AB"/>
  <rect x="10" y="11" width="3" height="1" fill="#E535AB"/>
  <rect x="19" y="11" width="1" height="1" fill="#E535AC"/>
  <rect x="20" y="11" width="2" height="1" fill="#E535AB"/>
  <rect x="22" y="11" width="1" height="1" fill="#E435AB"/>
  <rect x="25" y="11" width="5" height="1" fill="#E535AB"/>
  <rect x="3" y="12" width="3" height="1" fill="#E535AB"/>
  <rect x="9" y="12" width="3" height="1" fill="#E535AB"/>
  <rect x="20" y="12" width="3" height="1" fill="#E535AB"/>
  <rect x="26" y="12" width="3" height="1" fill="#E535AB"/>
  <rect x="3" y="13" width="3" height="1" fill="#E535AB"/>
  <rect x="8" y="13" width="3" height="1" fill="#E535AB"/>
  <rect x="21" y="13" width="3" height="1" fill="#E535AB"/>
  <rect x="26" y="13" width="3" height="1" fill="#E535AB"/>
  <rect x="3" y="14" width="3" height="1" fill="#E535AB"/>
  <rect x="8" y="14" width="3" height="1" fill="#E535AB"/>
  <rect x="21" y="14" width="3" height="1" fill="#E535AB"/>
  <rect x="26" y="14" width="3" height="1" fill="#E535AB"/>
  <rect x="3" y="15" width="3" height="1" fill="#E535AB"/>
  <rect x="7" y="15" width="3" height="1" fill="#E535AB"/>
  <rect x="22" y="15" width="3" height="1" fill="#E535AB"/>
  <rect x="26" y="15" width="3" height="1" fill="#E535AB"/>
  <rect x="3" y="16" width="3" height="1" fill="#E535AB"/>
  <rect x="7" y="16" width="3" height="1" fill="#E535AB"/>
  <rect x="22" y="16" width="3" height="1" fill="#E535AB"/>
  <rect x="26" y="16" width="3" height="1" fill="#E535AB"/>
  <rect x="3" y="17" width="6" height="1" fill="#E535AB"/>
  <rect x="23" y="17" width="6" height="1" fill="#E535AB"/>
  <rect x="3" y="18" width="5" height="1" fill="#E535AB"/>
  <rect x="8" y="18" width="1" height="1" fill="#E634AB"/>
  <rect x="23" y="18" width="6" height="1" fill="#E535AB"/>
  <rect x="3" y="19" width="5" height="1" fill="#E535AB"/>
  <rect x="24" y="19" width="5" height="1" fill="#E535AB"/>
  <rect x="2" y="20" width="5" height="1" fill="#E535AB"/>
  <rect x="25" y="20" width="5" height="1" fill="#E535AB"/>
  <rect x="1" y="21" width="30" height="1" fill="#E535AB"/>
  <rect x="1" y="22" width="30" height="1" fill="#E535AB"/>
  <rect x="1" y="23" width="30" height="1" fill="#E535AB"/>
  <rect x="2" y="24" width="9" height="1" fill="#E535AB"/>
  <rect x="22" y="24" width="8" height="1" fill="#E535AB"/>
  <rect x="3" y="25" width="9" height="1" fill="#E535AB"/>
  <rect x="20" y="25" width="5" height="1" fill="#E535AB"/>
  <rect x="25" y="25" width="1" height="1" fill="#E534AC"/>
  <rect x="26" y="25" width="3" height="1" fill="#E535AB"/>
  <rect x="9" y="26" width="14" height="1" fill="#E535AB"/>
  <rect x="10" y="27" width="1" height="1" fill="#E634AC"/>
  <rect x="11" y="27" width="10" height="1" fill="#E535AB"/>
  <rect x="12" y="28" width="8" height="1" fill="#E535AB"/>
  <rect x="13" y="29" width="6" height="1" fill="#E535AB"/>
  <rect x="13" y="30" width="6" height="1" fill="#E535AB"/>
  <rect x="13" y="31" width="6" height="1" fill="#E535AB"/>
  </svg>
);

GraphqlColor.displayName = "GraphqlColor";
