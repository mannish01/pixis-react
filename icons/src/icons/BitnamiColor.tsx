import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BitnamiColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="6" height="1" fill="#2A5D84"/>
  <rect x="12" y="1" width="9" height="1" fill="#2A5D84"/>
  <rect x="12" y="2" width="10" height="1" fill="#2A5D84"/>
  <rect x="12" y="3" width="12" height="1" fill="#2A5D84"/>
  <rect x="6" y="4" width="2" height="1" fill="#2A5C84"/>
  <rect x="12" y="4" width="14" height="1" fill="#2A5D84"/>
  <rect x="4" y="5" width="4" height="1" fill="#2A5C84"/>
  <rect x="12" y="5" width="16" height="1" fill="#2A5D84"/>
  <rect x="2" y="6" width="1" height="1" fill="#2A5C83"/>
  <rect x="3" y="6" width="2" height="1" fill="#2A5D84"/>
  <rect x="5" y="6" width="3" height="1" fill="#2A5C84"/>
  <rect x="12" y="6" width="17" height="1" fill="#2A5D84"/>
  <rect x="1" y="7" width="1" height="1" fill="#2B5D84"/>
  <rect x="2" y="7" width="6" height="1" fill="#2A5D84"/>
  <rect x="12" y="7" width="3" height="1" fill="#2A5D84"/>
  <rect x="17" y="7" width="13" height="1" fill="#2A5D84"/>
  <rect x="1" y="8" width="7" height="1" fill="#2A5D84"/>
  <rect x="12" y="8" width="2" height="1" fill="#2A5D84"/>
  <rect x="18" y="8" width="13" height="1" fill="#2A5D84"/>
  <rect x="1" y="9" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="9" width="4" height="1" fill="#2A5D83"/>
  <rect x="6" y="9" width="2" height="1" fill="#2A5D84"/>
  <rect x="20" y="9" width="11" height="1" fill="#2A5D84"/>
  <rect x="1" y="10" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="10" width="6" height="1" fill="#2A5D83"/>
  <rect x="22" y="10" width="9" height="1" fill="#2A5D84"/>
  <rect x="1" y="11" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="11" width="6" height="1" fill="#2A5D83"/>
  <rect x="15" y="11" width="1" height="1" fill="#1B3B54"/>
  <rect x="16" y="11" width="1" height="1" fill="#1A3B55"/>
  <rect x="23" y="11" width="8" height="1" fill="#2A5D84"/>
  <rect x="1" y="12" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="12" width="6" height="1" fill="#2A5D83"/>
  <rect x="14" y="12" width="4" height="1" fill="#1A3B54"/>
  <rect x="24" y="12" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="13" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="13" width="6" height="1" fill="#2A5D83"/>
  <rect x="12" y="13" width="8" height="1" fill="#1A3B54"/>
  <rect x="24" y="13" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="14" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="14" width="6" height="1" fill="#2A5D83"/>
  <rect x="12" y="14" width="1" height="1" fill="#2D4B62"/>
  <rect x="13" y="14" width="6" height="1" fill="#1A3B54"/>
  <rect x="19" y="14" width="1" height="1" fill="#304E65"/>
  <rect x="24" y="14" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="15" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="15" width="6" height="1" fill="#2A5D83"/>
  <rect x="12" y="15" width="2" height="1" fill="#2D4B62"/>
  <rect x="14" y="15" width="1" height="1" fill="#2C4A61"/>
  <rect x="15" y="15" width="2" height="1" fill="#1A3B54"/>
  <rect x="17" y="15" width="3" height="1" fill="#304E65"/>
  <rect x="24" y="15" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="16" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="16" width="6" height="1" fill="#2A5D83"/>
  <rect x="12" y="16" width="2" height="1" fill="#2D4B62"/>
  <rect x="14" y="16" width="2" height="1" fill="#2C4A61"/>
  <rect x="16" y="16" width="4" height="1" fill="#304E65"/>
  <rect x="24" y="16" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="17" width="3" height="1" fill="#295D83"/>
  <rect x="4" y="17" width="4" height="1" fill="#2A5D83"/>
  <rect x="12" y="17" width="2" height="1" fill="#2D4B62"/>
  <rect x="14" y="17" width="2" height="1" fill="#2C4A61"/>
  <rect x="16" y="17" width="4" height="1" fill="#304E65"/>
  <rect x="24" y="17" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="18" width="7" height="1" fill="#295D83"/>
  <rect x="12" y="18" width="1" height="1" fill="#1A3B54"/>
  <rect x="13" y="18" width="2" height="1" fill="#2D4B62"/>
  <rect x="15" y="18" width="1" height="1" fill="#2C4A61"/>
  <rect x="16" y="18" width="1" height="1" fill="#304D64"/>
  <rect x="17" y="18" width="2" height="1" fill="#304E65"/>
  <rect x="19" y="18" width="1" height="1" fill="#1A3B54"/>
  <rect x="24" y="18" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="19" width="7" height="1" fill="#295D83"/>
  <rect x="14" y="19" width="1" height="1" fill="#1A3B54"/>
  <rect x="15" y="19" width="1" height="1" fill="#2C4A61"/>
  <rect x="16" y="19" width="1" height="1" fill="#304D64"/>
  <rect x="17" y="19" width="1" height="1" fill="#1A3B54"/>
  <rect x="24" y="19" width="7" height="1" fill="#2A5D84"/>
  <rect x="1" y="20" width="7" height="1" fill="#295D83"/>
  <rect x="8" y="20" width="1" height="1" fill="#2A5D84"/>
  <rect x="23" y="20" width="8" height="1" fill="#2A5D84"/>
  <rect x="1" y="21" width="5" height="1" fill="#295D83"/>
  <rect x="6" y="21" width="4" height="1" fill="#2A5D84"/>
  <rect x="22" y="21" width="9" height="1" fill="#2A5D84"/>
  <rect x="1" y="22" width="4" height="1" fill="#295D83"/>
  <rect x="5" y="22" width="7" height="1" fill="#2A5D84"/>
  <rect x="20" y="22" width="11" height="1" fill="#2A5D84"/>
  <rect x="1" y="23" width="1" height="1" fill="#2A5D84"/>
  <rect x="2" y="23" width="1" height="1" fill="#295D83"/>
  <rect x="3" y="23" width="11" height="1" fill="#2A5D84"/>
  <rect x="18" y="23" width="13" height="1" fill="#2A5D84"/>
  <rect x="2" y="24" width="13" height="1" fill="#2A5D84"/>
  <rect x="17" y="24" width="13" height="1" fill="#2A5D84"/>
  <rect x="3" y="25" width="26" height="1" fill="#2A5D84"/>
  <rect x="4" y="26" width="24" height="1" fill="#2A5D84"/>
  <rect x="6" y="27" width="20" height="1" fill="#2A5D84"/>
  <rect x="8" y="28" width="16" height="1" fill="#2A5D84"/>
  <rect x="10" y="29" width="12" height="1" fill="#2A5D84"/>
  <rect x="11" y="30" width="10" height="1" fill="#2A5D84"/>
  <rect x="13" y="31" width="6" height="1" fill="#2A5D84"/>
  </svg>
);

BitnamiColor.displayName = "BitnamiColor";
