import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BunColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="1" width="2" height="1" fill="#000000"/>
  <rect x="12" y="2" width="7" height="1" fill="#000000"/>
  <rect x="10" y="3" width="3" height="1" fill="#000000"/>
  <rect x="13" y="3" width="2" height="1" fill="#FFFEFC"/>
  <rect x="15" y="3" width="2" height="1" fill="#FBF0DF"/>
  <rect x="17" y="3" width="3" height="1" fill="#000000"/>
  <rect x="8" y="4" width="3" height="1" fill="#000000"/>
  <rect x="11" y="4" width="2" height="1" fill="#FFFEFC"/>
  <rect x="13" y="4" width="2" height="1" fill="#FBF0DF"/>
  <rect x="15" y="4" width="1" height="1" fill="#CCBEA7"/>
  <rect x="16" y="4" width="1" height="1" fill="#FBF0DF"/>
  <rect x="17" y="4" width="1" height="1" fill="#CCBEA7"/>
  <rect x="18" y="4" width="1" height="1" fill="#FBF0DF"/>
  <rect x="19" y="4" width="3" height="1" fill="#000000"/>
  <rect x="7" y="5" width="3" height="1" fill="#000000"/>
  <rect x="10" y="5" width="1" height="1" fill="#FFFEFC"/>
  <rect x="11" y="5" width="1" height="1" fill="#FBF0DF"/>
  <rect x="12" y="5" width="1" height="1" fill="#CCBEA7"/>
  <rect x="13" y="5" width="5" height="1" fill="#FBF0DF"/>
  <rect x="18" y="5" width="1" height="1" fill="#CCBEA7"/>
  <rect x="19" y="5" width="2" height="1" fill="#FBF0DF"/>
  <rect x="21" y="5" width="3" height="1" fill="#000000"/>
  <rect x="5" y="6" width="3" height="1" fill="#000000"/>
  <rect x="8" y="6" width="1" height="1" fill="#FFFEFC"/>
  <rect x="9" y="6" width="2" height="1" fill="#FBF0DF"/>
  <rect x="11" y="6" width="1" height="1" fill="#CCBEA7"/>
  <rect x="12" y="6" width="4" height="1" fill="#FBF0DF"/>
  <rect x="16" y="6" width="1" height="1" fill="#CCBEA7"/>
  <rect x="17" y="6" width="1" height="1" fill="#FBF0DF"/>
  <rect x="18" y="6" width="1" height="1" fill="#CCBEA7"/>
  <rect x="19" y="6" width="3" height="1" fill="#FBF0DF"/>
  <rect x="22" y="6" width="4" height="1" fill="#000000"/>
  <rect x="4" y="7" width="2" height="1" fill="#000000"/>
  <rect x="6" y="7" width="1" height="1" fill="#FFFEFC"/>
  <rect x="7" y="7" width="3" height="1" fill="#FBF0DF"/>
  <rect x="10" y="7" width="1" height="1" fill="#CCBEA7"/>
  <rect x="11" y="7" width="2" height="1" fill="#FBF0DF"/>
  <rect x="13" y="7" width="1" height="1" fill="#CCBEA7"/>
  <rect x="14" y="7" width="2" height="1" fill="#FBF0DF"/>
  <rect x="16" y="7" width="1" height="1" fill="#CCBEA7"/>
  <rect x="17" y="7" width="7" height="1" fill="#FBF0DF"/>
  <rect x="24" y="7" width="3" height="1" fill="#000000"/>
  <rect x="3" y="8" width="2" height="1" fill="#000000"/>
  <rect x="5" y="8" width="1" height="1" fill="#FFFEFC"/>
  <rect x="6" y="8" width="6" height="1" fill="#FBF0DF"/>
  <rect x="12" y="8" width="1" height="1" fill="#CCBEA7"/>
  <rect x="13" y="8" width="12" height="1" fill="#FBF0DF"/>
  <rect x="25" y="8" width="3" height="1" fill="#000000"/>
  <rect x="2" y="9" width="2" height="1" fill="#000000"/>
  <rect x="4" y="9" width="1" height="1" fill="#FFFEFC"/>
  <rect x="5" y="9" width="21" height="1" fill="#FBF0DF"/>
  <rect x="26" y="9" width="3" height="1" fill="#000000"/>
  <rect x="1" y="10" width="2" height="1" fill="#000000"/>
  <rect x="3" y="10" width="1" height="1" fill="#FFFEFC"/>
  <rect x="4" y="10" width="23" height="1" fill="#FBF0DF"/>
  <rect x="27" y="10" width="3" height="1" fill="#000000"/>
  <rect x="0" y="11" width="2" height="1" fill="#000000"/>
  <rect x="2" y="11" width="1" height="1" fill="#FFFEFC"/>
  <rect x="3" y="11" width="25" height="1" fill="#FBF0DF"/>
  <rect x="28" y="11" width="3" height="1" fill="#000000"/>
  <rect x="0" y="12" width="2" height="1" fill="#000000"/>
  <rect x="2" y="12" width="1" height="1" fill="#FFFEFC"/>
  <rect x="3" y="12" width="26" height="1" fill="#FBF0DF"/>
  <rect x="29" y="12" width="2" height="1" fill="#000000"/>
  <rect x="0" y="13" width="1" height="1" fill="#000000"/>
  <rect x="1" y="13" width="1" height="1" fill="#FFFEFC"/>
  <rect x="2" y="13" width="7" height="1" fill="#FBF0DF"/>
  <rect x="9" y="13" width="3" height="1" fill="#000000"/>
  <rect x="12" y="13" width="7" height="1" fill="#FBF0DF"/>
  <rect x="19" y="13" width="3" height="1" fill="#000000"/>
  <rect x="22" y="13" width="7" height="1" fill="#FBF0DF"/>
  <rect x="29" y="13" width="3" height="1" fill="#000000"/>
  <rect x="0" y="14" width="1" height="1" fill="#000000"/>
  <rect x="1" y="14" width="1" height="1" fill="#FFFEFC"/>
  <rect x="2" y="14" width="6" height="1" fill="#FBF0DF"/>
  <rect x="8" y="14" width="1" height="1" fill="#000000"/>
  <rect x="9" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="14" width="2" height="1" fill="#000000"/>
  <rect x="12" y="14" width="6" height="1" fill="#FBF0DF"/>
  <rect x="18" y="14" width="1" height="1" fill="#000000"/>
  <rect x="19" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="20" y="14" width="2" height="1" fill="#000000"/>
  <rect x="22" y="14" width="7" height="1" fill="#FBF0DF"/>
  <rect x="29" y="14" width="3" height="1" fill="#000000"/>
  <rect x="0" y="15" width="1" height="1" fill="#000000"/>
  <rect x="1" y="15" width="7" height="1" fill="#FBF0DF"/>
  <rect x="8" y="15" width="4" height="1" fill="#000000"/>
  <rect x="12" y="15" width="6" height="1" fill="#FBF0DF"/>
  <rect x="18" y="15" width="4" height="1" fill="#000000"/>
  <rect x="22" y="15" width="7" height="1" fill="#FBF0DF"/>
  <rect x="29" y="15" width="3" height="1" fill="#000000"/>
  <rect x="0" y="16" width="1" height="1" fill="#000000"/>
  <rect x="1" y="16" width="7" height="1" fill="#FBF0DF"/>
  <rect x="8" y="16" width="4" height="1" fill="#000000"/>
  <rect x="12" y="16" width="6" height="1" fill="#FBF0DF"/>
  <rect x="18" y="16" width="4" height="1" fill="#000000"/>
  <rect x="22" y="16" width="7" height="1" fill="#FBF0DF"/>
  <rect x="29" y="16" width="3" height="1" fill="#000000"/>
  <rect x="0" y="17" width="1" height="1" fill="#000000"/>
  <rect x="1" y="17" width="6" height="1" fill="#FBF0DF"/>
  <rect x="7" y="17" width="4" height="1" fill="#FEBBD0"/>
  <rect x="11" y="17" width="8" height="1" fill="#FBF0DF"/>
  <rect x="19" y="17" width="4" height="1" fill="#FEBBD0"/>
  <rect x="23" y="17" width="5" height="1" fill="#FBF0DF"/>
  <rect x="28" y="17" width="1" height="1" fill="#F6DECE"/>
  <rect x="29" y="17" width="3" height="1" fill="#000000"/>
  <rect x="0" y="18" width="1" height="1" fill="#000000"/>
  <rect x="1" y="18" width="6" height="1" fill="#FBF0DF"/>
  <rect x="7" y="18" width="4" height="1" fill="#FEBBD0"/>
  <rect x="11" y="18" width="8" height="1" fill="#FBF0DF"/>
  <rect x="19" y="18" width="5" height="1" fill="#FEBBD0"/>
  <rect x="24" y="18" width="4" height="1" fill="#FBF0DF"/>
  <rect x="28" y="18" width="1" height="1" fill="#F6DECE"/>
  <rect x="29" y="18" width="3" height="1" fill="#000000"/>
  <rect x="0" y="19" width="2" height="1" fill="#000000"/>
  <rect x="2" y="19" width="10" height="1" fill="#FBF0DF"/>
  <rect x="12" y="19" width="1" height="1" fill="#000000"/>
  <rect x="13" y="19" width="2" height="1" fill="#B71422"/>
  <rect x="15" y="19" width="1" height="1" fill="#000000"/>
  <rect x="16" y="19" width="2" height="1" fill="#B71422"/>
  <rect x="18" y="19" width="9" height="1" fill="#FBF0DF"/>
  <rect x="27" y="19" width="2" height="1" fill="#F6DECE"/>
  <rect x="29" y="19" width="3" height="1" fill="#000000"/>
  <rect x="0" y="20" width="2" height="1" fill="#000000"/>
  <rect x="2" y="20" width="11" height="1" fill="#FBF0DF"/>
  <rect x="13" y="20" width="1" height="1" fill="#000000"/>
  <rect x="14" y="20" width="3" height="1" fill="#FF6164"/>
  <rect x="17" y="20" width="1" height="1" fill="#000000"/>
  <rect x="18" y="20" width="9" height="1" fill="#FBF0DF"/>
  <rect x="27" y="20" width="1" height="1" fill="#F6DECE"/>
  <rect x="28" y="20" width="4" height="1" fill="#000000"/>
  <rect x="1" y="21" width="2" height="1" fill="#000000"/>
  <rect x="3" y="21" width="11" height="1" fill="#FBF0DF"/>
  <rect x="14" y="21" width="1" height="1" fill="#000000"/>
  <rect x="15" y="21" width="1" height="1" fill="#FF6164"/>
  <rect x="16" y="21" width="1" height="1" fill="#000000"/>
  <rect x="17" y="21" width="9" height="1" fill="#FBF0DF"/>
  <rect x="26" y="21" width="2" height="1" fill="#F6DECE"/>
  <rect x="28" y="21" width="4" height="1" fill="#000000"/>
  <rect x="1" y="22" width="2" height="1" fill="#000000"/>
  <rect x="3" y="22" width="22" height="1" fill="#FBF0DF"/>
  <rect x="25" y="22" width="2" height="1" fill="#F6DECE"/>
  <rect x="27" y="22" width="5" height="1" fill="#000000"/>
  <rect x="2" y="23" width="2" height="1" fill="#000000"/>
  <rect x="4" y="23" width="20" height="1" fill="#FBF0DF"/>
  <rect x="24" y="23" width="2" height="1" fill="#F6DECE"/>
  <rect x="26" y="23" width="5" height="1" fill="#000000"/>
  <rect x="3" y="24" width="3" height="1" fill="#000000"/>
  <rect x="6" y="24" width="16" height="1" fill="#FBF0DF"/>
  <rect x="22" y="24" width="3" height="1" fill="#F6DECE"/>
  <rect x="25" y="24" width="5" height="1" fill="#000000"/>
  <rect x="4" y="25" width="3" height="1" fill="#000000"/>
  <rect x="7" y="25" width="2" height="1" fill="#F6DECE"/>
  <rect x="9" y="25" width="10" height="1" fill="#FBF0DF"/>
  <rect x="19" y="25" width="4" height="1" fill="#F6DECE"/>
  <rect x="23" y="25" width="7" height="1" fill="#000000"/>
  <rect x="5" y="26" width="5" height="1" fill="#000000"/>
  <rect x="10" y="26" width="11" height="1" fill="#F6DECE"/>
  <rect x="21" y="26" width="8" height="1" fill="#000000"/>
  <rect x="6" y="27" width="21" height="1" fill="#000000"/>
  <rect x="8" y="28" width="18" height="1" fill="#000000"/>
  <rect x="10" y="29" width="13" height="1" fill="#000000"/>
  <rect x="16" y="30" width="2" height="1" fill="#000000"/>
  </svg>
);

BunColor.displayName = "BunColor";
