import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CloudflareWorkersColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="11" width="3" height="1" fill="#FFEBC8"/>
  <rect x="5" y="11" width="3" height="1" fill="#FAB743"/>
  <rect x="1" y="12" width="1" height="1" fill="#FAB743"/>
  <rect x="2" y="12" width="1" height="1" fill="#F39325"/>
  <rect x="3" y="12" width="2" height="1" fill="#FFEBC8"/>
  <rect x="5" y="12" width="3" height="1" fill="#FAB743"/>
  <rect x="1" y="13" width="2" height="1" fill="#FAB743"/>
  <rect x="3" y="13" width="3" height="1" fill="#FFEBC8"/>
  <rect x="6" y="13" width="3" height="1" fill="#FAB743"/>
  <rect x="11" y="13" width="16" height="1" fill="#656566"/>
  <rect x="0" y="14" width="4" height="1" fill="#FAB743"/>
  <rect x="4" y="14" width="2" height="1" fill="#FFEBC8"/>
  <rect x="6" y="14" width="3" height="1" fill="#FAB743"/>
  <rect x="11" y="14" width="16" height="1" fill="#656566"/>
  <rect x="0" y="15" width="3" height="1" fill="#FAB743"/>
  <rect x="4" y="15" width="3" height="1" fill="#FFEBC8"/>
  <rect x="7" y="15" width="3" height="1" fill="#FAB743"/>
  <rect x="11" y="15" width="6" height="1" fill="#232324"/>
  <rect x="22" y="15" width="1" height="1" fill="#232324"/>
  <rect x="0" y="16" width="3" height="1" fill="#FAB743"/>
  <rect x="4" y="16" width="3" height="1" fill="#FFEBC8"/>
  <rect x="7" y="16" width="3" height="1" fill="#FAB743"/>
  <rect x="11" y="16" width="21" height="1" fill="#232324"/>
  <rect x="0" y="17" width="4" height="1" fill="#FAB743"/>
  <rect x="4" y="17" width="2" height="1" fill="#FFEBC8"/>
  <rect x="6" y="17" width="3" height="1" fill="#FAB743"/>
  <rect x="11" y="17" width="21" height="1" fill="#232324"/>
  <rect x="1" y="18" width="2" height="1" fill="#FAB743"/>
  <rect x="3" y="18" width="3" height="1" fill="#FFEBC8"/>
  <rect x="6" y="18" width="3" height="1" fill="#FAB743"/>
  <rect x="12" y="18" width="9" height="1" fill="#232324"/>
  <rect x="22" y="18" width="10" height="1" fill="#232324"/>
  <rect x="1" y="19" width="2" height="1" fill="#FAB743"/>
  <rect x="3" y="19" width="2" height="1" fill="#FFEBC8"/>
  <rect x="5" y="19" width="1" height="1" fill="#F4A838"/>
  <rect x="6" y="19" width="2" height="1" fill="#FAB743"/>
  <rect x="17" y="19" width="1" height="1" fill="#242424"/>
  <rect x="18" y="19" width="1" height="1" fill="#222224"/>
  <rect x="26" y="19" width="1" height="1" fill="#232324"/>
  <rect x="30" y="19" width="1" height="1" fill="#242424"/>
  <rect x="31" y="19" width="1" height="1" fill="#232324"/>
  <rect x="2" y="20" width="3" height="1" fill="#FFEBC8"/>
  <rect x="5" y="20" width="1" height="1" fill="#F4A838"/>
  <rect x="6" y="20" width="2" height="1" fill="#FAB743"/>
  </svg>
);

CloudflareWorkersColor.displayName = "CloudflareWorkersColor";
