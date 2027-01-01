import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const JestColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="20" height="1" fill="#FFFFFF"/>
  <rect x="11" y="1" width="3" height="1" fill="#FFFFFF"/>
  <rect x="14" y="1" width="14" height="1" fill="#99425B"/>
  <rect x="28" y="1" width="3" height="1" fill="#FFFFFF"/>
  <rect x="11" y="2" width="2" height="1" fill="#FFFFFF"/>
  <rect x="13" y="2" width="15" height="1" fill="#99425B"/>
  <rect x="28" y="2" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="3" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="3" width="14" height="1" fill="#99425B"/>
  <rect x="28" y="3" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="4" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="4" width="13" height="1" fill="#99425B"/>
  <rect x="27" y="4" width="3" height="1" fill="#FFFFFF"/>
  <rect x="12" y="5" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="5" width="13" height="1" fill="#99425B"/>
  <rect x="27" y="5" width="2" height="1" fill="#FFFFFF"/>
  <rect x="13" y="6" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="6" width="5" height="1" fill="#99425B"/>
  <rect x="20" y="6" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="6" width="5" height="1" fill="#99425B"/>
  <rect x="27" y="6" width="2" height="1" fill="#FFFFFF"/>
  <rect x="13" y="7" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="7" width="5" height="1" fill="#99425B"/>
  <rect x="20" y="7" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="7" width="4" height="1" fill="#99425B"/>
  <rect x="26" y="7" width="3" height="1" fill="#FFFFFF"/>
  <rect x="13" y="8" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="8" width="4" height="1" fill="#99425B"/>
  <rect x="19" y="8" width="4" height="1" fill="#FFFFFF"/>
  <rect x="23" y="8" width="3" height="1" fill="#99425B"/>
  <rect x="26" y="8" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="9" width="2" height="1" fill="#FFFFFF"/>
  <rect x="16" y="9" width="3" height="1" fill="#99425B"/>
  <rect x="19" y="9" width="1" height="1" fill="#FFFFFF"/>
  <rect x="20" y="9" width="1" height="1" fill="#99425B"/>
  <rect x="21" y="9" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="9" width="3" height="1" fill="#99425B"/>
  <rect x="26" y="9" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="16" y="10" width="2" height="1" fill="#99425B"/>
  <rect x="18" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="20" y="10" width="2" height="1" fill="#99425B"/>
  <rect x="22" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="10" width="2" height="1" fill="#99425B"/>
  <rect x="25" y="10" width="3" height="1" fill="#FFFFFF"/>
  <rect x="14" y="11" width="3" height="1" fill="#FFFFFF"/>
  <rect x="17" y="11" width="1" height="1" fill="#99425B"/>
  <rect x="18" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="19" y="11" width="3" height="1" fill="#99425B"/>
  <rect x="22" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="24" y="11" width="1" height="1" fill="#99425B"/>
  <rect x="25" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="12" width="6" height="1" fill="#FFFFFF"/>
  <rect x="13" y="12" width="6" height="1" fill="#FFFFFF"/>
  <rect x="19" y="12" width="4" height="1" fill="#99425B"/>
  <rect x="23" y="12" width="6" height="1" fill="#FFFFFF"/>
  <rect x="3" y="13" width="7" height="1" fill="#FFFFFF"/>
  <rect x="12" y="13" width="7" height="1" fill="#FFFFFF"/>
  <rect x="19" y="13" width="4" height="1" fill="#99425B"/>
  <rect x="23" y="13" width="6" height="1" fill="#FFFFFF"/>
  <rect x="2" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="5" y="14" width="3" height="1" fill="#99425B"/>
  <rect x="8" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="14" width="4" height="1" fill="#99425B"/>
  <rect x="18" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="20" y="14" width="2" height="1" fill="#99425B"/>
  <rect x="22" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="24" y="14" width="4" height="1" fill="#99425B"/>
  <rect x="28" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="4" y="15" width="5" height="1" fill="#99425B"/>
  <rect x="9" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="12" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="15" width="4" height="1" fill="#99425B"/>
  <rect x="18" y="15" width="5" height="1" fill="#FFFFFF"/>
  <rect x="23" y="15" width="5" height="1" fill="#99425B"/>
  <rect x="28" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="4" y="16" width="4" height="1" fill="#99425B"/>
  <rect x="8" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="16" width="4" height="1" fill="#99425B"/>
  <rect x="18" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="20" y="16" width="2" height="1" fill="#99425B"/>
  <rect x="22" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="24" y="16" width="4" height="1" fill="#99425B"/>
  <rect x="28" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="5" y="17" width="3" height="1" fill="#99425B"/>
  <rect x="8" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="15" y="17" width="2" height="1" fill="#99425B"/>
  <rect x="17" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="19" y="17" width="3" height="1" fill="#99425B"/>
  <rect x="22" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="24" y="17" width="3" height="1" fill="#99425B"/>
  <rect x="27" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="3" y="18" width="7" height="1" fill="#FFFFFF"/>
  <rect x="13" y="18" width="5" height="1" fill="#FFFFFF"/>
  <rect x="18" y="18" width="5" height="1" fill="#99425B"/>
  <rect x="23" y="18" width="7" height="1" fill="#FFFFFF"/>
  <rect x="2" y="19" width="6" height="1" fill="#FFFFFF"/>
  <rect x="13" y="19" width="3" height="1" fill="#FFFFFF"/>
  <rect x="16" y="19" width="12" height="1" fill="#99425B"/>
  <rect x="28" y="19" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="20" width="2" height="1" fill="#FFFFFF"/>
  <rect x="4" y="20" width="2" height="1" fill="#99425B"/>
  <rect x="6" y="20" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="20" width="3" height="1" fill="#FFFFFF"/>
  <rect x="15" y="20" width="13" height="1" fill="#99425B"/>
  <rect x="28" y="20" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="4" y="21" width="2" height="1" fill="#99425B"/>
  <rect x="6" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="11" y="21" width="3" height="1" fill="#FFFFFF"/>
  <rect x="14" y="21" width="14" height="1" fill="#99425B"/>
  <rect x="28" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="1" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="22" width="3" height="1" fill="#99425B"/>
  <rect x="6" y="22" width="7" height="1" fill="#FFFFFF"/>
  <rect x="13" y="22" width="15" height="1" fill="#99425B"/>
  <rect x="28" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="1" y="23" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="23" width="4" height="1" fill="#99425B"/>
  <rect x="7" y="23" width="4" height="1" fill="#FFFFFF"/>
  <rect x="11" y="23" width="16" height="1" fill="#99425B"/>
  <rect x="27" y="23" width="3" height="1" fill="#FFFFFF"/>
  <rect x="1" y="24" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="24" width="5" height="1" fill="#99425B"/>
  <rect x="8" y="24" width="2" height="1" fill="#FFFFFF"/>
  <rect x="10" y="24" width="16" height="1" fill="#99425B"/>
  <rect x="26" y="24" width="3" height="1" fill="#FFFFFF"/>
  <rect x="1" y="25" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="25" width="20" height="1" fill="#99425B"/>
  <rect x="23" y="25" width="5" height="1" fill="#FFFFFF"/>
  <rect x="1" y="26" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="26" width="16" height="1" fill="#99425B"/>
  <rect x="19" y="26" width="8" height="1" fill="#FFFFFF"/>
  <rect x="1" y="27" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="27" width="13" height="1" fill="#99425B"/>
  <rect x="16" y="27" width="7" height="1" fill="#FFFFFF"/>
  <rect x="1" y="28" width="3" height="1" fill="#FFFFFF"/>
  <rect x="4" y="28" width="10" height="1" fill="#99425B"/>
  <rect x="14" y="28" width="5" height="1" fill="#FFFFFF"/>
  <rect x="2" y="29" width="3" height="1" fill="#FFFFFF"/>
  <rect x="5" y="29" width="7" height="1" fill="#99425B"/>
  <rect x="12" y="29" width="5" height="1" fill="#FFFFFF"/>
  <rect x="3" y="30" width="4" height="1" fill="#FFFFFF"/>
  <rect x="7" y="30" width="2" height="1" fill="#99425B"/>
  <rect x="9" y="30" width="6" height="1" fill="#FFFFFF"/>
  <rect x="4" y="31" width="9" height="1" fill="#FFFFFF"/>
  </svg>
);

JestColor.displayName = "JestColor";
