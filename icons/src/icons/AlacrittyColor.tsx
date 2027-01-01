import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AlacrittyColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="6" height="1" fill="#EC2B02"/>
  <rect x="12" y="1" width="1" height="1" fill="#ED3002"/>
  <rect x="13" y="1" width="5" height="1" fill="#ED2E02"/>
  <rect x="18" y="1" width="2" height="1" fill="#ED3002"/>
  <rect x="12" y="2" width="6" height="1" fill="#ED3402"/>
  <rect x="18" y="2" width="2" height="1" fill="#ED3302"/>
  <rect x="11" y="3" width="1" height="1" fill="#EE3902"/>
  <rect x="12" y="3" width="5" height="1" fill="#EE3702"/>
  <rect x="17" y="3" width="1" height="1" fill="#EE3902"/>
  <rect x="18" y="3" width="1" height="1" fill="#EE3602"/>
  <rect x="19" y="3" width="2" height="1" fill="#EE3902"/>
  <rect x="11" y="4" width="6" height="1" fill="#EE3D02"/>
  <rect x="17" y="4" width="3" height="1" fill="#EE3C02"/>
  <rect x="20" y="4" width="1" height="1" fill="#EF3E02"/>
  <rect x="11" y="5" width="1" height="1" fill="#EF4202"/>
  <rect x="12" y="5" width="4" height="1" fill="#EF4002"/>
  <rect x="16" y="5" width="1" height="1" fill="#EF4202"/>
  <rect x="17" y="5" width="3" height="1" fill="#EF3F02"/>
  <rect x="20" y="5" width="1" height="1" fill="#EF4202"/>
  <rect x="10" y="6" width="1" height="1" fill="#F04702"/>
  <rect x="11" y="6" width="5" height="1" fill="#EF4402"/>
  <rect x="16" y="6" width="5" height="1" fill="#EF4502"/>
  <rect x="21" y="6" width="1" height="1" fill="#F04702"/>
  <rect x="10" y="7" width="1" height="1" fill="#F04B01"/>
  <rect x="11" y="7" width="5" height="1" fill="#F04902"/>
  <rect x="16" y="7" width="5" height="1" fill="#F04802"/>
  <rect x="21" y="7" width="1" height="1" fill="#F04B01"/>
  <rect x="9" y="8" width="2" height="1" fill="#F15001"/>
  <rect x="11" y="8" width="6" height="1" fill="#F04D01"/>
  <rect x="17" y="8" width="5" height="1" fill="#F04E01"/>
  <rect x="22" y="8" width="1" height="1" fill="#F15001"/>
  <rect x="9" y="9" width="1" height="1" fill="#F15401"/>
  <rect x="10" y="9" width="5" height="1" fill="#F15201"/>
  <rect x="17" y="9" width="4" height="1" fill="#F15101"/>
  <rect x="21" y="9" width="2" height="1" fill="#F15301"/>
  <rect x="9" y="10" width="5" height="1" fill="#F25801"/>
  <rect x="14" y="10" width="1" height="1" fill="#F15601"/>
  <rect x="17" y="10" width="5" height="1" fill="#F15601"/>
  <rect x="22" y="10" width="1" height="1" fill="#F25901"/>
  <rect x="8" y="11" width="1" height="1" fill="#F25D01"/>
  <rect x="9" y="11" width="5" height="1" fill="#F25B01"/>
  <rect x="14" y="11" width="1" height="1" fill="#F25A01"/>
  <rect x="17" y="11" width="3" height="1" fill="#F25A01"/>
  <rect x="20" y="11" width="3" height="1" fill="#F25C01"/>
  <rect x="23" y="11" width="1" height="1" fill="#F25D01"/>
  <rect x="8" y="12" width="5" height="1" fill="#F36101"/>
  <rect x="13" y="12" width="1" height="1" fill="#F25F01"/>
  <rect x="18" y="12" width="5" height="1" fill="#F25F01"/>
  <rect x="23" y="12" width="1" height="1" fill="#F36201"/>
  <rect x="7" y="13" width="1" height="1" fill="#F36601"/>
  <rect x="8" y="13" width="5" height="1" fill="#F36401"/>
  <rect x="13" y="13" width="1" height="1" fill="#F36301"/>
  <rect x="15" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="13" width="1" height="1" fill="#F36301"/>
  <rect x="19" y="13" width="5" height="1" fill="#F36501"/>
  <rect x="24" y="13" width="1" height="1" fill="#F36601"/>
  <rect x="7" y="14" width="1" height="1" fill="#F46B01"/>
  <rect x="8" y="14" width="4" height="1" fill="#F46A01"/>
  <rect x="12" y="14" width="1" height="1" fill="#F36801"/>
  <rect x="15" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="19" y="14" width="5" height="1" fill="#F36801"/>
  <rect x="24" y="14" width="1" height="1" fill="#F46B01"/>
  <rect x="7" y="15" width="1" height="1" fill="#F46F01"/>
  <rect x="8" y="15" width="4" height="1" fill="#F46D01"/>
  <rect x="12" y="15" width="1" height="1" fill="#F46C01"/>
  <rect x="14" y="15" width="4" height="1" fill="#FFFFFF"/>
  <rect x="19" y="15" width="1" height="1" fill="#F46C01"/>
  <rect x="20" y="15" width="5" height="1" fill="#F46E01"/>
  <rect x="6" y="16" width="1" height="1" fill="#F57401"/>
  <rect x="7" y="16" width="5" height="1" fill="#F57301"/>
  <rect x="12" y="16" width="1" height="1" fill="#F47001"/>
  <rect x="14" y="16" width="4" height="1" fill="#FFFFFF"/>
  <rect x="19" y="16" width="1" height="1" fill="#F47001"/>
  <rect x="20" y="16" width="4" height="1" fill="#F47101"/>
  <rect x="24" y="16" width="2" height="1" fill="#F57301"/>
  <rect x="6" y="17" width="1" height="1" fill="#F57801"/>
  <rect x="7" y="17" width="4" height="1" fill="#F57601"/>
  <rect x="11" y="17" width="1" height="1" fill="#F57501"/>
  <rect x="14" y="17" width="4" height="1" fill="#FFFFFF"/>
  <rect x="20" y="17" width="1" height="1" fill="#F57501"/>
  <rect x="21" y="17" width="3" height="1" fill="#F57701"/>
  <rect x="24" y="17" width="1" height="1" fill="#F57601"/>
  <rect x="25" y="17" width="1" height="1" fill="#F57801"/>
  <rect x="5" y="18" width="1" height="1" fill="#F67D01"/>
  <rect x="6" y="18" width="5" height="1" fill="#F67C01"/>
  <rect x="11" y="18" width="1" height="1" fill="#F57901"/>
  <rect x="13" y="18" width="6" height="1" fill="#FFFFFF"/>
  <rect x="20" y="18" width="1" height="1" fill="#F57901"/>
  <rect x="21" y="18" width="2" height="1" fill="#F67B01"/>
  <rect x="23" y="18" width="3" height="1" fill="#F67C01"/>
  <rect x="26" y="18" width="1" height="1" fill="#F67D01"/>
  <rect x="5" y="19" width="1" height="1" fill="#F68101"/>
  <rect x="6" y="19" width="5" height="1" fill="#F67F01"/>
  <rect x="13" y="19" width="1" height="1" fill="#069EFE"/>
  <rect x="14" y="19" width="4" height="1" fill="#FFFFFF"/>
  <rect x="18" y="19" width="1" height="1" fill="#069EFE"/>
  <rect x="21" y="19" width="1" height="1" fill="#F67E01"/>
  <rect x="22" y="19" width="1" height="1" fill="#F68001"/>
  <rect x="23" y="19" width="3" height="1" fill="#F67F01"/>
  <rect x="26" y="19" width="1" height="1" fill="#F68101"/>
  <rect x="4" y="20" width="1" height="1" fill="#F78601"/>
  <rect x="5" y="20" width="5" height="1" fill="#F78501"/>
  <rect x="10" y="20" width="1" height="1" fill="#F78301"/>
  <rect x="12" y="20" width="2" height="1" fill="#069EFE"/>
  <rect x="14" y="20" width="4" height="1" fill="#FFFFFF"/>
  <rect x="18" y="20" width="2" height="1" fill="#069EFE"/>
  <rect x="21" y="20" width="1" height="1" fill="#F78301"/>
  <rect x="22" y="20" width="5" height="1" fill="#F78501"/>
  <rect x="27" y="20" width="1" height="1" fill="#F78601"/>
  <rect x="4" y="21" width="1" height="1" fill="#F78A01"/>
  <rect x="5" y="21" width="5" height="1" fill="#F78801"/>
  <rect x="13" y="21" width="2" height="1" fill="#069EFE"/>
  <rect x="15" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="21" width="2" height="1" fill="#069EFE"/>
  <rect x="22" y="21" width="5" height="1" fill="#F78801"/>
  <rect x="27" y="21" width="1" height="1" fill="#F78A01"/>
  <rect x="4" y="22" width="5" height="1" fill="#F88E01"/>
  <rect x="9" y="22" width="1" height="1" fill="#F88C01"/>
  <rect x="13" y="22" width="2" height="1" fill="#069EFE"/>
  <rect x="15" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="22" width="2" height="1" fill="#069EFE"/>
  <rect x="22" y="22" width="1" height="1" fill="#F88C01"/>
  <rect x="23" y="22" width="5" height="1" fill="#F88E01"/>
  <rect x="3" y="23" width="1" height="1" fill="#F89300"/>
  <rect x="4" y="23" width="5" height="1" fill="#F89100"/>
  <rect x="9" y="23" width="1" height="1" fill="#F89000"/>
  <rect x="13" y="23" width="2" height="1" fill="#069EFE"/>
  <rect x="15" y="23" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="23" width="2" height="1" fill="#069EFE"/>
  <rect x="22" y="23" width="1" height="1" fill="#F88F01"/>
  <rect x="23" y="23" width="5" height="1" fill="#F89100"/>
  <rect x="28" y="23" width="1" height="1" fill="#F89300"/>
  <rect x="3" y="24" width="1" height="1" fill="#F99800"/>
  <rect x="4" y="24" width="4" height="1" fill="#F99700"/>
  <rect x="8" y="24" width="1" height="1" fill="#F99500"/>
  <rect x="14" y="24" width="4" height="1" fill="#069EFE"/>
  <rect x="23" y="24" width="1" height="1" fill="#F99500"/>
  <rect x="24" y="24" width="3" height="1" fill="#F99700"/>
  <rect x="27" y="24" width="1" height="1" fill="#F99600"/>
  <rect x="28" y="24" width="1" height="1" fill="#F99700"/>
  <rect x="2" y="25" width="1" height="1" fill="#FA9D00"/>
  <rect x="3" y="25" width="1" height="1" fill="#F99C00"/>
  <rect x="4" y="25" width="4" height="1" fill="#F99A00"/>
  <rect x="8" y="25" width="1" height="1" fill="#F99900"/>
  <rect x="14" y="25" width="4" height="1" fill="#069EFE"/>
  <rect x="23" y="25" width="1" height="1" fill="#F99900"/>
  <rect x="24" y="25" width="3" height="1" fill="#F99A00"/>
  <rect x="27" y="25" width="1" height="1" fill="#F99900"/>
  <rect x="28" y="25" width="1" height="1" fill="#F99C00"/>
  <rect x="29" y="25" width="1" height="1" fill="#FA9B00"/>
  <rect x="2" y="26" width="5" height="1" fill="#FAA000"/>
  <rect x="7" y="26" width="1" height="1" fill="#FA9E00"/>
  <rect x="14" y="26" width="4" height="1" fill="#069EFE"/>
  <rect x="24" y="26" width="1" height="1" fill="#FA9E00"/>
  <rect x="25" y="26" width="1" height="1" fill="#FAA000"/>
  <rect x="26" y="26" width="3" height="1" fill="#FA9F00"/>
  <rect x="29" y="26" width="1" height="1" fill="#FAA000"/>
  <rect x="2" y="27" width="5" height="1" fill="#FAA300"/>
  <rect x="7" y="27" width="1" height="1" fill="#FAA200"/>
  <rect x="14" y="27" width="4" height="1" fill="#069EFE"/>
  <rect x="24" y="27" width="1" height="1" fill="#FAA200"/>
  <rect x="25" y="27" width="1" height="1" fill="#FAA300"/>
  <rect x="26" y="27" width="3" height="1" fill="#FAA200"/>
  <rect x="29" y="27" width="1" height="1" fill="#FAA400"/>
  <rect x="2" y="28" width="5" height="1" fill="#FBA700"/>
  <rect x="15" y="28" width="2" height="1" fill="#069EFE"/>
  <rect x="25" y="28" width="4" height="1" fill="#FBA600"/>
  <rect x="29" y="28" width="1" height="1" fill="#FBA700"/>
  <rect x="15" y="29" width="2" height="1" fill="#069EFE"/>
  <rect x="15" y="30" width="2" height="1" fill="#069EFE"/>
  <rect x="15" y="31" width="2" height="1" fill="#069EFE"/>
  </svg>
);

AlacrittyColor.displayName = "AlacrittyColor";
