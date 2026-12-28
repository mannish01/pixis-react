import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Ansible = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1"/>
  <rect x="9" y="1" width="14" height="1"/>
  <rect x="7" y="2" width="18" height="1"/>
  <rect x="6" y="3" width="20" height="1"/>
  <rect x="5" y="4" width="22" height="1"/>
  <rect x="4" y="5" width="24" height="1"/>
  <rect x="3" y="6" width="26" height="1"/>
  <rect x="2" y="7" width="13" height="1"/>
  <rect x="17" y="7" width="13" height="1"/>
  <rect x="2" y="8" width="13" height="1"/>
  <rect x="18" y="8" width="12" height="1"/>
  <rect x="1" y="9" width="13" height="1"/>
  <rect x="18" y="9" width="13" height="1"/>
  <rect x="1" y="10" width="13" height="1"/>
  <rect x="19" y="10" width="12" height="1"/>
  <rect x="1" y="11" width="12" height="1"/>
  <rect x="16" y="11" width="1" height="1"/>
  <rect x="19" y="11" width="12" height="1"/>
  <rect x="0" y="12" width="13" height="1"/>
  <rect x="15" y="12" width="2" height="1"/>
  <rect x="19" y="12" width="13" height="1"/>
  <rect x="0" y="13" width="13" height="1"/>
  <rect x="15" y="13" width="3" height="1"/>
  <rect x="20" y="13" width="12" height="1"/>
  <rect x="0" y="14" width="12" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="20" y="14" width="12" height="1"/>
  <rect x="0" y="15" width="12" height="1"/>
  <rect x="14" y="15" width="4" height="1"/>
  <rect x="21" y="15" width="11" height="1"/>
  <rect x="0" y="16" width="11" height="1"/>
  <rect x="16" y="16" width="3" height="1"/>
  <rect x="21" y="16" width="11" height="1"/>
  <rect x="0" y="17" width="11" height="1"/>
  <rect x="13" y="17" width="1" height="1"/>
  <rect x="17" y="17" width="2" height="1"/>
  <rect x="22" y="17" width="10" height="1"/>
  <rect x="0" y="18" width="11" height="1"/>
  <rect x="13" y="18" width="2" height="1"/>
  <rect x="18" y="18" width="2" height="1"/>
  <rect x="22" y="18" width="10" height="1"/>
  <rect x="0" y="19" width="10" height="1"/>
  <rect x="12" y="19" width="4" height="1"/>
  <rect x="22" y="19" width="10" height="1"/>
  <rect x="1" y="20" width="9" height="1"/>
  <rect x="12" y="20" width="6" height="1"/>
  <rect x="23" y="20" width="8" height="1"/>
  <rect x="1" y="21" width="8" height="1"/>
  <rect x="12" y="21" width="7" height="1"/>
  <rect x="23" y="21" width="8" height="1"/>
  <rect x="1" y="22" width="8" height="1"/>
  <rect x="11" y="22" width="9" height="1"/>
  <rect x="24" y="22" width="7" height="1"/>
  <rect x="2" y="23" width="6" height="1"/>
  <rect x="11" y="23" width="10" height="1"/>
  <rect x="24" y="23" width="6" height="1"/>
  <rect x="2" y="24" width="28" height="1"/>
  <rect x="3" y="25" width="26" height="1"/>
  <rect x="4" y="26" width="24" height="1"/>
  <rect x="5" y="27" width="22" height="1"/>
  <rect x="6" y="28" width="20" height="1"/>
  <rect x="7" y="29" width="18" height="1"/>
  <rect x="9" y="30" width="14" height="1"/>
  <rect x="12" y="31" width="8" height="1"/>
  </svg>
);

Ansible.displayName = "Ansible";
