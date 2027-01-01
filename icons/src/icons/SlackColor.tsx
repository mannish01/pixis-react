import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SlackColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="0" width="6" height="1" fill="#36C5F0"/>
  <rect x="17" y="0" width="6" height="1" fill="#2EB67D"/>
  <rect x="8" y="1" width="7" height="1" fill="#36C5F0"/>
  <rect x="17" y="1" width="7" height="1" fill="#2EB67D"/>
  <rect x="8" y="2" width="8" height="1" fill="#36C5F0"/>
  <rect x="16" y="2" width="8" height="1" fill="#2EB67D"/>
  <rect x="8" y="3" width="8" height="1" fill="#36C5F0"/>
  <rect x="16" y="3" width="8" height="1" fill="#2EB67D"/>
  <rect x="8" y="4" width="8" height="1" fill="#36C5F0"/>
  <rect x="16" y="4" width="8" height="1" fill="#2EB67D"/>
  <rect x="8" y="5" width="8" height="1" fill="#36C5F0"/>
  <rect x="16" y="5" width="8" height="1" fill="#2EB67D"/>
  <rect x="9" y="6" width="7" height="1" fill="#36C5F0"/>
  <rect x="16" y="6" width="8" height="1" fill="#2EB67D"/>
  <rect x="16" y="7" width="8" height="1" fill="#2EB67D"/>
  <rect x="1" y="8" width="13" height="1" fill="#36C5F0"/>
  <rect x="16" y="8" width="8" height="1" fill="#2EB67D"/>
  <rect x="26" y="8" width="5" height="1" fill="#2EB67D"/>
  <rect x="0" y="9" width="15" height="1" fill="#36C5F0"/>
  <rect x="16" y="9" width="8" height="1" fill="#2EB67D"/>
  <rect x="25" y="9" width="7" height="1" fill="#2EB67D"/>
  <rect x="0" y="10" width="16" height="1" fill="#36C5F0"/>
  <rect x="16" y="10" width="8" height="1" fill="#2EB67D"/>
  <rect x="25" y="10" width="7" height="1" fill="#2EB67D"/>
  <rect x="0" y="11" width="16" height="1" fill="#36C5F0"/>
  <rect x="16" y="11" width="8" height="1" fill="#2EB67D"/>
  <rect x="25" y="11" width="7" height="1" fill="#2EB67D"/>
  <rect x="0" y="12" width="16" height="1" fill="#36C5F0"/>
  <rect x="16" y="12" width="8" height="1" fill="#2EB67D"/>
  <rect x="25" y="12" width="7" height="1" fill="#2EB67D"/>
  <rect x="0" y="13" width="15" height="1" fill="#36C5F0"/>
  <rect x="17" y="13" width="7" height="1" fill="#2EB67D"/>
  <rect x="25" y="13" width="7" height="1" fill="#2EB67D"/>
  <rect x="0" y="14" width="15" height="1" fill="#36C5F0"/>
  <rect x="17" y="14" width="6" height="1" fill="#2EB67D"/>
  <rect x="25" y="14" width="7" height="1" fill="#2EB67D"/>
  <rect x="2" y="15" width="11" height="1" fill="#36C5F0"/>
  <rect x="19" y="15" width="3" height="1" fill="#2EB67D"/>
  <rect x="25" y="15" width="5" height="1" fill="#2EB67D"/>
  <rect x="2" y="16" width="5" height="1" fill="#E01E5A"/>
  <rect x="10" y="16" width="3" height="1" fill="#E01E5A"/>
  <rect x="19" y="16" width="11" height="1" fill="#ECB22E"/>
  <rect x="0" y="17" width="7" height="1" fill="#E01E5A"/>
  <rect x="9" y="17" width="6" height="1" fill="#E01E5A"/>
  <rect x="17" y="17" width="15" height="1" fill="#ECB22E"/>
  <rect x="0" y="18" width="7" height="1" fill="#E01E5A"/>
  <rect x="8" y="18" width="7" height="1" fill="#E01E5A"/>
  <rect x="17" y="18" width="15" height="1" fill="#ECB22E"/>
  <rect x="0" y="19" width="7" height="1" fill="#E01E5A"/>
  <rect x="8" y="19" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="19" width="16" height="1" fill="#ECB22E"/>
  <rect x="0" y="20" width="7" height="1" fill="#E01E5A"/>
  <rect x="8" y="20" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="20" width="16" height="1" fill="#ECB22E"/>
  <rect x="0" y="21" width="7" height="1" fill="#E01E5A"/>
  <rect x="8" y="21" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="21" width="16" height="1" fill="#ECB22E"/>
  <rect x="0" y="22" width="7" height="1" fill="#E01E5A"/>
  <rect x="8" y="22" width="8" height="1" fill="#E01E5A"/>
  <rect x="17" y="22" width="15" height="1" fill="#ECB22E"/>
  <rect x="1" y="23" width="5" height="1" fill="#E01E5A"/>
  <rect x="8" y="23" width="8" height="1" fill="#E01E5A"/>
  <rect x="18" y="23" width="13" height="1" fill="#ECB22E"/>
  <rect x="8" y="24" width="8" height="1" fill="#E01E5A"/>
  <rect x="8" y="25" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="25" width="7" height="1" fill="#ECB22E"/>
  <rect x="8" y="26" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="26" width="8" height="1" fill="#ECB22E"/>
  <rect x="8" y="27" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="27" width="8" height="1" fill="#ECB22E"/>
  <rect x="8" y="28" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="28" width="8" height="1" fill="#ECB22E"/>
  <rect x="8" y="29" width="8" height="1" fill="#E01E5A"/>
  <rect x="16" y="29" width="8" height="1" fill="#ECB22E"/>
  <rect x="8" y="30" width="7" height="1" fill="#E01E5A"/>
  <rect x="17" y="30" width="7" height="1" fill="#ECB22E"/>
  <rect x="9" y="31" width="6" height="1" fill="#E01E5A"/>
  <rect x="17" y="31" width="6" height="1" fill="#ECB22E"/>
  </svg>
);

SlackColor.displayName = "SlackColor";
