import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const TerserColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="11" width="3" height="1" fill="#FF6B00"/>
  <rect x="0" y="12" width="3" height="1" fill="#FF6B00"/>
  <rect x="0" y="13" width="3" height="1" fill="#FF6B00"/>
  <rect x="0" y="14" width="2" height="1" fill="#FF6B00"/>
  <rect x="2" y="14" width="1" height="1" fill="#05CE7C"/>
  <rect x="5" y="14" width="4" height="1" fill="#FF6B00"/>
  <rect x="10" y="14" width="2" height="1" fill="#DA3AB3"/>
  <rect x="12" y="14" width="3" height="1" fill="#00B3E3"/>
  <rect x="16" y="14" width="4" height="1" fill="#FF4338"/>
  <rect x="22" y="14" width="1" height="1" fill="#FF6C00"/>
  <rect x="23" y="14" width="3" height="1" fill="#FF6B00"/>
  <rect x="28" y="14" width="2" height="1" fill="#DA3AB3"/>
  <rect x="30" y="14" width="2" height="1" fill="#00B3E3"/>
  <rect x="0" y="15" width="2" height="1" fill="#055600"/>
  <rect x="2" y="15" width="1" height="1" fill="#05CE7C"/>
  <rect x="4" y="15" width="6" height="1" fill="#FF6B00"/>
  <rect x="10" y="15" width="2" height="1" fill="#DA3AB3"/>
  <rect x="12" y="15" width="1" height="1" fill="#00299F"/>
  <rect x="13" y="15" width="2" height="1" fill="#00B3E3"/>
  <rect x="15" y="15" width="5" height="1" fill="#FF4338"/>
  <rect x="21" y="15" width="6" height="1" fill="#FF6B00"/>
  <rect x="28" y="15" width="1" height="1" fill="#DA3AB3"/>
  <rect x="29" y="15" width="1" height="1" fill="#00299F"/>
  <rect x="30" y="15" width="2" height="1" fill="#00B3E3"/>
  <rect x="0" y="16" width="2" height="1" fill="#FF6B00"/>
  <rect x="2" y="16" width="1" height="1" fill="#05CE7C"/>
  <rect x="3" y="16" width="5" height="1" fill="#FF6B00"/>
  <rect x="8" y="16" width="2" height="1" fill="#DA1800"/>
  <rect x="10" y="16" width="3" height="1" fill="#00299F"/>
  <rect x="13" y="16" width="2" height="1" fill="#00B3E3"/>
  <rect x="15" y="16" width="5" height="1" fill="#FF4338"/>
  <rect x="21" y="16" width="5" height="1" fill="#FF6B00"/>
  <rect x="26" y="16" width="2" height="1" fill="#DA1800"/>
  <rect x="28" y="16" width="2" height="1" fill="#00299F"/>
  <rect x="30" y="16" width="2" height="1" fill="#00B3E3"/>
  <rect x="0" y="17" width="6" height="1" fill="#FF6B00"/>
  <rect x="6" y="17" width="2" height="1" fill="#DA3AB3"/>
  <rect x="8" y="17" width="2" height="1" fill="#DA1800"/>
  <rect x="10" y="17" width="3" height="1" fill="#00299F"/>
  <rect x="15" y="17" width="5" height="1" fill="#FF4338"/>
  <rect x="20" y="17" width="1" height="1" fill="#FF4337"/>
  <rect x="21" y="17" width="2" height="1" fill="#FF6B00"/>
  <rect x="23" y="17" width="2" height="1" fill="#DA3AB3"/>
  <rect x="25" y="17" width="3" height="1" fill="#DA1800"/>
  <rect x="28" y="17" width="2" height="1" fill="#00299F"/>
  <rect x="0" y="18" width="4" height="1" fill="#FF6B00"/>
  <rect x="4" y="18" width="2" height="1" fill="#DA1800"/>
  <rect x="6" y="18" width="2" height="1" fill="#DA3AB3"/>
  <rect x="8" y="18" width="1" height="1" fill="#FF6B00"/>
  <rect x="10" y="18" width="3" height="1" fill="#00299F"/>
  <rect x="15" y="18" width="6" height="1" fill="#FF4338"/>
  <rect x="21" y="18" width="2" height="1" fill="#DA1800"/>
  <rect x="23" y="18" width="2" height="1" fill="#DA3AB3"/>
  <rect x="25" y="18" width="1" height="1" fill="#FF6B00"/>
  <rect x="28" y="18" width="2" height="1" fill="#00299F"/>
  <rect x="0" y="19" width="3" height="1" fill="#FF6B00"/>
  <rect x="4" y="19" width="1" height="1" fill="#DA1800"/>
  <rect x="5" y="19" width="5" height="1" fill="#FF6B00"/>
  <rect x="10" y="19" width="3" height="1" fill="#00299F"/>
  <rect x="15" y="19" width="1" height="1" fill="#FF4238"/>
  <rect x="16" y="19" width="5" height="1" fill="#FF4338"/>
  <rect x="21" y="19" width="1" height="1" fill="#DA1800"/>
  <rect x="22" y="19" width="5" height="1" fill="#FF6B00"/>
  <rect x="28" y="19" width="2" height="1" fill="#00299F"/>
  <rect x="0" y="20" width="3" height="1" fill="#FF6B00"/>
  <rect x="4" y="20" width="6" height="1" fill="#FF6B00"/>
  <rect x="10" y="20" width="3" height="1" fill="#00299F"/>
  <rect x="15" y="20" width="5" height="1" fill="#FF4338"/>
  <rect x="22" y="20" width="5" height="1" fill="#FF6B00"/>
  <rect x="28" y="20" width="2" height="1" fill="#00299F"/>
  </svg>
);

TerserColor.displayName = "TerserColor";
