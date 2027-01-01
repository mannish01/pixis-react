import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LinkerdColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="1" width="4" height="1" fill="#A2EACF"/>
  <rect x="18" y="1" width="4" height="1" fill="#7CE1C0"/>
  <rect x="9" y="2" width="7" height="1" fill="#A2EACF"/>
  <rect x="16" y="2" width="7" height="1" fill="#7CE1C0"/>
  <rect x="7" y="3" width="1" height="1" fill="#A3EACF"/>
  <rect x="10" y="3" width="6" height="1" fill="#A2EACF"/>
  <rect x="16" y="3" width="6" height="1" fill="#7CE1C0"/>
  <rect x="24" y="3" width="1" height="1" fill="#7BE1C0"/>
  <rect x="5" y="4" width="4" height="1" fill="#A2EACF"/>
  <rect x="12" y="4" width="6" height="1" fill="#A2EACF"/>
  <rect x="18" y="4" width="2" height="1" fill="#7CE1C0"/>
  <rect x="23" y="4" width="4" height="1" fill="#7CE1C0"/>
  <rect x="4" y="5" width="7" height="1" fill="#A2EACF"/>
  <rect x="14" y="5" width="7" height="1" fill="#A2EACF"/>
  <rect x="21" y="5" width="7" height="1" fill="#7CE1C0"/>
  <rect x="1" y="6" width="2" height="1" fill="#A2EACF"/>
  <rect x="6" y="6" width="7" height="1" fill="#A2EACF"/>
  <rect x="16" y="6" width="5" height="1" fill="#A2EACF"/>
  <rect x="21" y="6" width="5" height="1" fill="#7CE1C0"/>
  <rect x="29" y="6" width="2" height="1" fill="#7CE1C0"/>
  <rect x="0" y="7" width="5" height="1" fill="#A2EACF"/>
  <rect x="8" y="7" width="7" height="1" fill="#A2EACF"/>
  <rect x="17" y="7" width="6" height="1" fill="#A2EACF"/>
  <rect x="23" y="7" width="1" height="1" fill="#7CE1C0"/>
  <rect x="27" y="7" width="5" height="1" fill="#7CE1C0"/>
  <rect x="0" y="8" width="1" height="1" fill="#40A0B4"/>
  <rect x="1" y="8" width="6" height="1" fill="#A2EACF"/>
  <rect x="9" y="8" width="7" height="1" fill="#A2EACF"/>
  <rect x="19" y="8" width="7" height="1" fill="#A2EACF"/>
  <rect x="26" y="8" width="5" height="1" fill="#7CE1C0"/>
  <rect x="31" y="8" width="1" height="1" fill="#40A0B4"/>
  <rect x="0" y="9" width="2" height="1" fill="#40A0B4"/>
  <rect x="2" y="9" width="6" height="1" fill="#A2EACF"/>
  <rect x="11" y="9" width="7" height="1" fill="#A2EACF"/>
  <rect x="21" y="9" width="6" height="1" fill="#A2EACF"/>
  <rect x="27" y="9" width="3" height="1" fill="#7CE1C0"/>
  <rect x="30" y="9" width="2" height="1" fill="#40A0B4"/>
  <rect x="0" y="10" width="3" height="1" fill="#40A0B4"/>
  <rect x="3" y="10" width="1" height="1" fill="#45C1A8"/>
  <rect x="4" y="10" width="6" height="1" fill="#A2EACF"/>
  <rect x="13" y="10" width="7" height="1" fill="#A2EACF"/>
  <rect x="22" y="10" width="1" height="1" fill="#A1E9CF"/>
  <rect x="23" y="10" width="6" height="1" fill="#A2EACF"/>
  <rect x="29" y="10" width="3" height="1" fill="#40A0B4"/>
  <rect x="0" y="11" width="2" height="1" fill="#40A0B4"/>
  <rect x="2" y="11" width="2" height="1" fill="#7CE1C0"/>
  <rect x="4" y="11" width="2" height="1" fill="#45C1A8"/>
  <rect x="6" y="11" width="6" height="1" fill="#A2EACF"/>
  <rect x="14" y="11" width="1" height="1" fill="#A1E9CF"/>
  <rect x="15" y="11" width="7" height="1" fill="#A2EACF"/>
  <rect x="24" y="11" width="6" height="1" fill="#A2EACF"/>
  <rect x="30" y="11" width="2" height="1" fill="#40A0B4"/>
  <rect x="0" y="12" width="6" height="1" fill="#7CE1C0"/>
  <rect x="6" y="12" width="7" height="1" fill="#A2EACF"/>
  <rect x="16" y="12" width="7" height="1" fill="#A2EACF"/>
  <rect x="26" y="12" width="6" height="1" fill="#A2EACF"/>
  <rect x="0" y="13" width="1" height="1" fill="#4AD8AC"/>
  <rect x="1" y="13" width="3" height="1" fill="#7CE1C0"/>
  <rect x="7" y="13" width="1" height="1" fill="#7CE1C0"/>
  <rect x="8" y="13" width="1" height="1" fill="#45C1A8"/>
  <rect x="9" y="13" width="6" height="1" fill="#A2EACF"/>
  <rect x="18" y="13" width="7" height="1" fill="#A2EACF"/>
  <rect x="28" y="13" width="3" height="1" fill="#A2EACF"/>
  <rect x="31" y="13" width="1" height="1" fill="#4AD8AC"/>
  <rect x="0" y="14" width="3" height="1" fill="#4AD8AC"/>
  <rect x="5" y="14" width="4" height="1" fill="#7CE1C0"/>
  <rect x="9" y="14" width="2" height="1" fill="#45C1A8"/>
  <rect x="11" y="14" width="6" height="1" fill="#A2EACF"/>
  <rect x="20" y="14" width="7" height="1" fill="#A2EACF"/>
  <rect x="29" y="14" width="3" height="1" fill="#4AD8AC"/>
  <rect x="0" y="15" width="3" height="1" fill="#4AD8AC"/>
  <rect x="4" y="15" width="1" height="1" fill="#4AD8AC"/>
  <rect x="5" y="15" width="6" height="1" fill="#7CE1C0"/>
  <rect x="12" y="15" width="7" height="1" fill="#A2EACF"/>
  <rect x="21" y="15" width="6" height="1" fill="#A2EACF"/>
  <rect x="27" y="15" width="1" height="1" fill="#4AD8AC"/>
  <rect x="29" y="15" width="3" height="1" fill="#4AD8AC"/>
  <rect x="0" y="16" width="3" height="1" fill="#4AD8AC"/>
  <rect x="4" y="16" width="3" height="1" fill="#4AD8AC"/>
  <rect x="7" y="16" width="2" height="1" fill="#7CE1C0"/>
  <rect x="12" y="16" width="1" height="1" fill="#7CE1C0"/>
  <rect x="13" y="16" width="2" height="1" fill="#45C1A8"/>
  <rect x="15" y="16" width="5" height="1" fill="#A2EACF"/>
  <rect x="23" y="16" width="2" height="1" fill="#A2EACF"/>
  <rect x="25" y="16" width="3" height="1" fill="#4AD8AC"/>
  <rect x="29" y="16" width="3" height="1" fill="#4AD8AC"/>
  <rect x="0" y="17" width="3" height="1" fill="#4AD8AC"/>
  <rect x="4" y="17" width="4" height="1" fill="#4AD8AC"/>
  <rect x="10" y="17" width="5" height="1" fill="#7CE1C0"/>
  <rect x="15" y="17" width="1" height="1" fill="#45C1A8"/>
  <rect x="16" y="17" width="6" height="1" fill="#A2EACF"/>
  <rect x="24" y="17" width="4" height="1" fill="#4AD8AC"/>
  <rect x="29" y="17" width="3" height="1" fill="#4AD8AC"/>
  <rect x="0" y="18" width="3" height="1" fill="#4AD8AC"/>
  <rect x="4" y="18" width="4" height="1" fill="#4AD8AC"/>
  <rect x="9" y="18" width="1" height="1" fill="#4AD8AC"/>
  <rect x="10" y="18" width="5" height="1" fill="#7CE1C0"/>
  <rect x="17" y="18" width="5" height="1" fill="#A2EACF"/>
  <rect x="22" y="18" width="1" height="1" fill="#4AD8AC"/>
  <rect x="24" y="18" width="4" height="1" fill="#4AD8AC"/>
  <rect x="29" y="18" width="3" height="1" fill="#4AD8AC"/>
  <rect x="0" y="19" width="3" height="1" fill="#4AD7AC"/>
  <rect x="4" y="19" width="4" height="1" fill="#4AD8AC"/>
  <rect x="9" y="19" width="3" height="1" fill="#4AD8AC"/>
  <rect x="12" y="19" width="4" height="1" fill="#45C1A8"/>
  <rect x="19" y="19" width="1" height="1" fill="#A2EACF"/>
  <rect x="20" y="19" width="3" height="1" fill="#4AD8AC"/>
  <rect x="24" y="19" width="4" height="1" fill="#4AD8AC"/>
  <rect x="29" y="19" width="3" height="1" fill="#4AD7AC"/>
  <rect x="0" y="20" width="3" height="1" fill="#4AD7AC"/>
  <rect x="4" y="20" width="4" height="1" fill="#4AD8AC"/>
  <rect x="9" y="20" width="3" height="1" fill="#4AD8AC"/>
  <rect x="12" y="20" width="6" height="1" fill="#45C1A8"/>
  <rect x="20" y="20" width="3" height="1" fill="#4AD8AC"/>
  <rect x="24" y="20" width="4" height="1" fill="#4AD8AC"/>
  <rect x="29" y="20" width="3" height="1" fill="#4AD7AC"/>
  <rect x="0" y="21" width="3" height="1" fill="#4AD7AC"/>
  <rect x="4" y="21" width="4" height="1" fill="#4AD8AC"/>
  <rect x="9" y="21" width="3" height="1" fill="#4AD8AC"/>
  <rect x="12" y="21" width="7" height="1" fill="#45C1A8"/>
  <rect x="20" y="21" width="3" height="1" fill="#4AD8AC"/>
  <rect x="24" y="21" width="4" height="1" fill="#4AD8AC"/>
  <rect x="29" y="21" width="3" height="1" fill="#4AD7AC"/>
  <rect x="0" y="22" width="3" height="1" fill="#4AD7AC"/>
  <rect x="4" y="22" width="4" height="1" fill="#4AD7AC"/>
  <rect x="9" y="22" width="3" height="1" fill="#4AD8AC"/>
  <rect x="14" y="22" width="6" height="1" fill="#45C1A8"/>
  <rect x="20" y="22" width="3" height="1" fill="#4AD8AC"/>
  <rect x="24" y="22" width="4" height="1" fill="#4AD7AC"/>
  <rect x="29" y="22" width="3" height="1" fill="#4AD7AC"/>
  <rect x="0" y="23" width="3" height="1" fill="#4AD7AC"/>
  <rect x="4" y="23" width="4" height="1" fill="#4AD7AC"/>
  <rect x="9" y="23" width="3" height="1" fill="#4AD8AC"/>
  <rect x="12" y="23" width="1" height="1" fill="#45C1A8"/>
  <rect x="16" y="23" width="4" height="1" fill="#45C1A8"/>
  <rect x="20" y="23" width="3" height="1" fill="#4AD8AC"/>
  <rect x="24" y="23" width="4" height="1" fill="#4AD7AC"/>
  <rect x="29" y="23" width="3" height="1" fill="#4AD7AC"/>
  <rect x="0" y="24" width="3" height="1" fill="#4AD7AC"/>
  <rect x="4" y="24" width="4" height="1" fill="#4AD7AC"/>
  <rect x="9" y="24" width="3" height="1" fill="#4AD8AC"/>
  <rect x="12" y="24" width="3" height="1" fill="#45C1A8"/>
  <rect x="17" y="24" width="1" height="1" fill="#44C1A8"/>
  <rect x="18" y="24" width="2" height="1" fill="#45C1A8"/>
  <rect x="20" y="24" width="3" height="1" fill="#4AD8AC"/>
  <rect x="24" y="24" width="4" height="1" fill="#4AD7AC"/>
  <rect x="29" y="24" width="3" height="1" fill="#4AD7AC"/>
  <rect x="1" y="25" width="2" height="1" fill="#4AD7AC"/>
  <rect x="4" y="25" width="4" height="1" fill="#4AD7AC"/>
  <rect x="9" y="25" width="3" height="1" fill="#4AD7AC"/>
  <rect x="12" y="25" width="4" height="1" fill="#45C1A8"/>
  <rect x="19" y="25" width="1" height="1" fill="#45C1A8"/>
  <rect x="20" y="25" width="3" height="1" fill="#4AD7AC"/>
  <rect x="24" y="25" width="4" height="1" fill="#4AD7AC"/>
  <rect x="29" y="25" width="2" height="1" fill="#4AD7AC"/>
  <rect x="4" y="26" width="4" height="1" fill="#4AD7AC"/>
  <rect x="9" y="26" width="3" height="1" fill="#4AD7AC"/>
  <rect x="12" y="26" width="6" height="1" fill="#45C1A8"/>
  <rect x="20" y="26" width="3" height="1" fill="#4AD7AC"/>
  <rect x="24" y="26" width="4" height="1" fill="#4AD7AC"/>
  <rect x="5" y="27" width="3" height="1" fill="#4AD7AC"/>
  <rect x="9" y="27" width="3" height="1" fill="#4AD7AC"/>
  <rect x="12" y="27" width="1" height="1" fill="#40A0B4"/>
  <rect x="13" y="27" width="1" height="1" fill="#338090"/>
  <rect x="14" y="27" width="6" height="1" fill="#45C1A8"/>
  <rect x="20" y="27" width="3" height="1" fill="#4AD7AC"/>
  <rect x="24" y="27" width="3" height="1" fill="#4AD7AC"/>
  <rect x="7" y="28" width="1" height="1" fill="#4AD8AC"/>
  <rect x="9" y="28" width="3" height="1" fill="#4AD7AC"/>
  <rect x="12" y="28" width="2" height="1" fill="#40A0B4"/>
  <rect x="14" y="28" width="2" height="1" fill="#338090"/>
  <rect x="16" y="28" width="4" height="1" fill="#45C1A8"/>
  <rect x="20" y="28" width="3" height="1" fill="#4AD7AC"/>
  <rect x="24" y="28" width="1" height="1" fill="#4AD7AC"/>
  <rect x="9" y="29" width="3" height="1" fill="#4AD7AC"/>
  <rect x="12" y="29" width="3" height="1" fill="#40A0B4"/>
  <rect x="15" y="29" width="1" height="1" fill="#338090"/>
  <rect x="16" y="29" width="4" height="1" fill="#45C1A8"/>
  <rect x="20" y="29" width="3" height="1" fill="#4AD7AC"/>
  <rect x="10" y="30" width="2" height="1" fill="#4AD7AC"/>
  <rect x="12" y="30" width="2" height="1" fill="#40A0B4"/>
  <rect x="18" y="30" width="2" height="1" fill="#45C1A8"/>
  <rect x="20" y="30" width="2" height="1" fill="#4AD7AC"/>
  </svg>
);

LinkerdColor.displayName = "LinkerdColor";
