import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const XcodeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="2" height="1" fill="#4A4D56"/>
  <rect x="17" y="0" width="2" height="1" fill="#64676C"/>
  <rect x="19" y="0" width="6" height="1" fill="#65686D"/>
  <rect x="15" y="1" width="2" height="1" fill="#75777F"/>
  <rect x="17" y="1" width="1" height="1" fill="#4A4D56"/>
  <rect x="18" y="1" width="1" height="1" fill="#74767E"/>
  <rect x="19" y="1" width="2" height="1" fill="#4A4D56"/>
  <rect x="21" y="1" width="6" height="1" fill="#65686D"/>
  <rect x="3" y="2" width="17" height="1" fill="#00C3F2"/>
  <rect x="20" y="2" width="1" height="1" fill="#4A4D56"/>
  <rect x="21" y="2" width="3" height="1" fill="#64676C"/>
  <rect x="24" y="2" width="3" height="1" fill="#65686D"/>
  <rect x="27" y="2" width="1" height="1" fill="#74747E"/>
  <rect x="2" y="3" width="19" height="1" fill="#00C3F2"/>
  <rect x="21" y="3" width="1" height="1" fill="#4A4D56"/>
  <rect x="22" y="3" width="4" height="1" fill="#64676C"/>
  <rect x="26" y="3" width="1" height="1" fill="#65686D"/>
  <rect x="27" y="3" width="2" height="1" fill="#74747E"/>
  <rect x="1" y="4" width="21" height="1" fill="#00C3F2"/>
  <rect x="22" y="4" width="5" height="1" fill="#64676C"/>
  <rect x="27" y="4" width="3" height="1" fill="#74747E"/>
  <rect x="30" y="4" width="2" height="1" fill="#92929E"/>
  <rect x="0" y="5" width="22" height="1" fill="#00C3F2"/>
  <rect x="22" y="5" width="1" height="1" fill="#63666B"/>
  <rect x="23" y="5" width="3" height="1" fill="#64676C"/>
  <rect x="26" y="5" width="1" height="1" fill="#606E84"/>
  <rect x="27" y="5" width="1" height="1" fill="#7B7D88"/>
  <rect x="28" y="5" width="1" height="1" fill="#74747E"/>
  <rect x="29" y="5" width="2" height="1" fill="#92929E"/>
  <rect x="31" y="5" width="1" height="1" fill="#BFC0D0"/>
  <rect x="0" y="6" width="22" height="1" fill="#00C3F2"/>
  <rect x="22" y="6" width="3" height="1" fill="#63666B"/>
  <rect x="25" y="6" width="1" height="1" fill="#606E84"/>
  <rect x="26" y="6" width="1" height="1" fill="#00C3F2"/>
  <rect x="27" y="6" width="1" height="1" fill="#606E84"/>
  <rect x="28" y="6" width="1" height="1" fill="#74747E"/>
  <rect x="29" y="6" width="2" height="1" fill="#92929E"/>
  <rect x="31" y="6" width="1" height="1" fill="#BFC0D0"/>
  <rect x="0" y="7" width="21" height="1" fill="#00C3F2"/>
  <rect x="21" y="7" width="3" height="1" fill="#63666B"/>
  <rect x="24" y="7" width="4" height="1" fill="#00C3F2"/>
  <rect x="28" y="7" width="2" height="1" fill="#92929E"/>
  <rect x="30" y="7" width="1" height="1" fill="#BFC0D0"/>
  <rect x="0" y="8" width="12" height="1" fill="#00C3F2"/>
  <rect x="12" y="8" width="2" height="1" fill="#00B5EF"/>
  <rect x="14" y="8" width="1" height="1" fill="#00C3F2"/>
  <rect x="15" y="8" width="2" height="1" fill="#00B5EF"/>
  <rect x="17" y="8" width="4" height="1" fill="#00C3F2"/>
  <rect x="21" y="8" width="3" height="1" fill="#344351"/>
  <rect x="24" y="8" width="5" height="1" fill="#00C3F2"/>
  <rect x="29" y="8" width="1" height="1" fill="#92929E"/>
  <rect x="30" y="8" width="1" height="1" fill="#BFC0D0"/>
  <rect x="0" y="9" width="12" height="1" fill="#00C3F2"/>
  <rect x="12" y="9" width="5" height="1" fill="#00B5EF"/>
  <rect x="17" y="9" width="3" height="1" fill="#00C3F2"/>
  <rect x="20" y="9" width="3" height="1" fill="#344351"/>
  <rect x="23" y="9" width="6" height="1" fill="#00C3F2"/>
  <rect x="0" y="10" width="13" height="1" fill="#00C3F2"/>
  <rect x="13" y="10" width="3" height="1" fill="#00B5EF"/>
  <rect x="16" y="10" width="4" height="1" fill="#00C3F2"/>
  <rect x="20" y="10" width="3" height="1" fill="#344351"/>
  <rect x="23" y="10" width="6" height="1" fill="#00C3F2"/>
  <rect x="0" y="11" width="13" height="1" fill="#00C3F2"/>
  <rect x="13" y="11" width="2" height="1" fill="#00B5EF"/>
  <rect x="15" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="16" y="11" width="3" height="1" fill="#00C3F2"/>
  <rect x="19" y="11" width="3" height="1" fill="#344351"/>
  <rect x="22" y="11" width="7" height="1" fill="#00C3F2"/>
  <rect x="0" y="12" width="13" height="1" fill="#00C3F2"/>
  <rect x="13" y="12" width="3" height="1" fill="#00B5EF"/>
  <rect x="16" y="12" width="2" height="1" fill="#00C3F2"/>
  <rect x="18" y="12" width="4" height="1" fill="#344351"/>
  <rect x="22" y="12" width="7" height="1" fill="#00C3F2"/>
  <rect x="0" y="13" width="12" height="1" fill="#00C3F2"/>
  <rect x="12" y="13" width="5" height="1" fill="#00B5EF"/>
  <rect x="17" y="13" width="1" height="1" fill="#00C3F2"/>
  <rect x="18" y="13" width="3" height="1" fill="#344351"/>
  <rect x="21" y="13" width="8" height="1" fill="#00C3F2"/>
  <rect x="0" y="14" width="11" height="1" fill="#00C3F2"/>
  <rect x="11" y="14" width="3" height="1" fill="#00B5EF"/>
  <rect x="14" y="14" width="1" height="1" fill="#00C3F2"/>
  <rect x="15" y="14" width="2" height="1" fill="#00B5EF"/>
  <rect x="17" y="14" width="3" height="1" fill="#2C3952"/>
  <rect x="20" y="14" width="1" height="1" fill="#344351"/>
  <rect x="21" y="14" width="8" height="1" fill="#00C3F2"/>
  <rect x="0" y="15" width="11" height="1" fill="#00C3F2"/>
  <rect x="11" y="15" width="2" height="1" fill="#00B5EF"/>
  <rect x="13" y="15" width="2" height="1" fill="#00C3F2"/>
  <rect x="15" y="15" width="2" height="1" fill="#00B5EF"/>
  <rect x="17" y="15" width="4" height="1" fill="#2C3952"/>
  <rect x="21" y="15" width="8" height="1" fill="#00C3F2"/>
  <rect x="0" y="16" width="10" height="1" fill="#00C3F2"/>
  <rect x="10" y="16" width="3" height="1" fill="#00B5EF"/>
  <rect x="13" y="16" width="3" height="1" fill="#00C3F2"/>
  <rect x="16" y="16" width="4" height="1" fill="#2C3952"/>
  <rect x="20" y="16" width="9" height="1" fill="#00C3F2"/>
  <rect x="0" y="17" width="10" height="1" fill="#00C3F2"/>
  <rect x="10" y="17" width="2" height="1" fill="#00B5EF"/>
  <rect x="12" y="17" width="3" height="1" fill="#00C3F2"/>
  <rect x="15" y="17" width="5" height="1" fill="#2C3952"/>
  <rect x="20" y="17" width="9" height="1" fill="#00C3F2"/>
  <rect x="0" y="18" width="9" height="1" fill="#00C3F2"/>
  <rect x="9" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="18" width="1" height="1" fill="#00B5EF"/>
  <rect x="11" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="12" y="18" width="3" height="1" fill="#00C3F2"/>
  <rect x="15" y="18" width="4" height="1" fill="#2C3952"/>
  <rect x="19" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="20" y="18" width="9" height="1" fill="#00C3F2"/>
  <rect x="0" y="19" width="5" height="1" fill="#00C3F2"/>
  <rect x="5" y="19" width="9" height="1" fill="#0A93E9"/>
  <rect x="14" y="19" width="5" height="1" fill="#2C3952"/>
  <rect x="19" y="19" width="1" height="1" fill="#00B5EF"/>
  <rect x="20" y="19" width="4" height="1" fill="#0A93E9"/>
  <rect x="24" y="19" width="5" height="1" fill="#00C3F2"/>
  <rect x="0" y="20" width="5" height="1" fill="#00C2F2"/>
  <rect x="5" y="20" width="9" height="1" fill="#0A93E9"/>
  <rect x="14" y="20" width="4" height="1" fill="#2C3952"/>
  <rect x="18" y="20" width="3" height="1" fill="#00B5EF"/>
  <rect x="21" y="20" width="2" height="1" fill="#0A93E9"/>
  <rect x="23" y="20" width="3" height="1" fill="#00C2F2"/>
  <rect x="26" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="27" y="20" width="2" height="1" fill="#00C2F2"/>
  <rect x="0" y="21" width="7" height="1" fill="#00C2F2"/>
  <rect x="7" y="21" width="3" height="1" fill="#00B5EF"/>
  <rect x="10" y="21" width="3" height="1" fill="#00C2F2"/>
  <rect x="13" y="21" width="5" height="1" fill="#2C3952"/>
  <rect x="18" y="21" width="1" height="1" fill="#00C2F2"/>
  <rect x="19" y="21" width="2" height="1" fill="#00B5EF"/>
  <rect x="21" y="21" width="8" height="1" fill="#00C2F2"/>
  <rect x="0" y="22" width="7" height="1" fill="#00C2F2"/>
  <rect x="7" y="22" width="2" height="1" fill="#00B5EF"/>
  <rect x="9" y="22" width="4" height="1" fill="#00C2F2"/>
  <rect x="13" y="22" width="4" height="1" fill="#2C3952"/>
  <rect x="17" y="22" width="2" height="1" fill="#00C2F2"/>
  <rect x="19" y="22" width="3" height="1" fill="#00B5EF"/>
  <rect x="22" y="22" width="7" height="1" fill="#00C2F2"/>
  <rect x="0" y="23" width="6" height="1" fill="#00C2F2"/>
  <rect x="6" y="23" width="3" height="1" fill="#00B5EF"/>
  <rect x="9" y="23" width="3" height="1" fill="#00C2F2"/>
  <rect x="12" y="23" width="5" height="1" fill="#2C3952"/>
  <rect x="17" y="23" width="3" height="1" fill="#00C2F2"/>
  <rect x="20" y="23" width="2" height="1" fill="#00B5EF"/>
  <rect x="22" y="23" width="7" height="1" fill="#00C2F2"/>
  <rect x="0" y="24" width="7" height="1" fill="#00C2F2"/>
  <rect x="7" y="24" width="1" height="1" fill="#00B5EF"/>
  <rect x="8" y="24" width="3" height="1" fill="#00C2F2"/>
  <rect x="11" y="24" width="5" height="1" fill="#2C3952"/>
  <rect x="16" y="24" width="5" height="1" fill="#00C2F2"/>
  <rect x="21" y="24" width="1" height="1" fill="#00B5EF"/>
  <rect x="22" y="24" width="7" height="1" fill="#00C2F2"/>
  <rect x="0" y="25" width="11" height="1" fill="#00C2F2"/>
  <rect x="11" y="25" width="5" height="1" fill="#2C3952"/>
  <rect x="16" y="25" width="13" height="1" fill="#00C2F2"/>
  <rect x="0" y="26" width="10" height="1" fill="#00C2F2"/>
  <rect x="10" y="26" width="5" height="1" fill="#2C3952"/>
  <rect x="15" y="26" width="13" height="1" fill="#00C2F2"/>
  <rect x="1" y="27" width="9" height="1" fill="#00C2F2"/>
  <rect x="10" y="27" width="5" height="1" fill="#2C3952"/>
  <rect x="15" y="27" width="13" height="1" fill="#00C2F2"/>
  <rect x="1" y="28" width="8" height="1" fill="#00C2F2"/>
  <rect x="9" y="28" width="5" height="1" fill="#2C3952"/>
  <rect x="14" y="28" width="13" height="1" fill="#00C2F2"/>
  <rect x="2" y="29" width="7" height="1" fill="#00C2F2"/>
  <rect x="9" y="29" width="5" height="1" fill="#2C3952"/>
  <rect x="14" y="29" width="12" height="1" fill="#00C2F2"/>
  <rect x="4" y="30" width="5" height="1" fill="#00C2F2"/>
  <rect x="9" y="30" width="2" height="1" fill="#3D4651"/>
  <rect x="11" y="30" width="3" height="1" fill="#2C3952"/>
  <rect x="14" y="30" width="10" height="1" fill="#00C2F2"/>
  <rect x="9" y="31" width="3" height="1" fill="#3D4651"/>
  <rect x="12" y="31" width="2" height="1" fill="#2C3952"/>
  </svg>
);

XcodeColor.displayName = "XcodeColor";
