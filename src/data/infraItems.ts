import type { ConteoInfraestructura } from "../types/Clubes";

import imgFutbol   from "../../assets/Futbol.png";
import imgTenis    from "../../assets/Tenis.png";
import imgNatacion from "../../assets/Pileta.png";
import imgBasket   from "../../assets/Basket.png";
import imgVoley    from "../../assets/Voley.png";
import imgRugby    from "../../assets/Rugby.png";
import imgHockey   from "../../assets/Hockey.png";
import imgPadel    from "../../assets/Padel.png";
import imgAtletismo from "../../assets/Atletismo.png";
import imgArco from "../../assets/TiroConArco.png";
import imgHandball from "../../assets/Handball.png";
import imgFutsal from "../../assets/Futsal.png";
import imgBochas from "../../assets/Bochas.png";
import imgSUM from "../../assets/SUM.png";
import otros       from "../../assets/Otras.png";

export interface InfraItemConfig {
  key: keyof ConteoInfraestructura;
  label: string;
  image: string | null;
  color: string;
  accentHex: string;
  ring: string;
  blurred?: boolean;
}

export const INFRA_ITEMS: InfraItemConfig[] = [
  { key: "CanchaFutbol",   label: "CANCHAS DE FÚTBOL",    image: imgFutbol,   color: "text-green-600",   accentHex: "#16a34a", ring: "hover:ring-green-600" },
  { key: "CanchaBasquet",  label: "CANCHAS DE BÁSQUET",   image: imgBasket,   color: "text-orange-400",  accentHex: "#f97316", ring: "hover:ring-orange-400" },
  { key: "CanchaHockey",   label: "CANCHAS DE HOCKEY",    image: imgHockey,   color: "text-green-700",   accentHex: "#0b6e2f", ring: "hover:ring-green-700" },
  { key: "CanchaTenis",    label: "CANCHAS DE TENIS",     image: imgTenis,    color: "text-amber-600",   accentHex: "#d97706", ring: "hover:ring-amber-600" },
  { key: "CanchaVoley",    label: "CANCHAS DE VOLEY",     image: imgVoley,    color: "text-orange-400",  accentHex: "#f97316", ring: "hover:ring-orange-400" },
  { key: "CanchaNatacion", label: "PILETAS DE NATACIÓN",  image: imgNatacion, color: "text-cyan-600",    accentHex: "#0891b2", ring: "hover:ring-cyan-600" },
  { key: "CanchaRugby",    label: "CANCHAS DE RUGBY",     image: imgRugby,    color: "text-green-600",   accentHex: "#059669", ring: "hover:ring-green-600" },
  { key: "CanchaPadel",    label: "CANCHAS DE PÁDEL",     image: imgPadel,    color: "text-indigo-700", accentHex: "#4338ca", ring: "hover:ring-indigo-700" },
  { key: "CanchaAtletismo",label: "PISTAS DE ATLETISMO", image: imgAtletismo, color: "text-amber-600",    accentHex: "#d97706", ring: "hover:ring-amber-600" },
  { key: "CanchaTiroConArco",     label: "CAMPO DE TIRO CON ARCO", image: imgArco, color: "text-green-600", accentHex: "#16a34a", ring: "hover:ring-green-600" },
  { key: "CanchaHandball", label: "CANCHAS DE HANDBALL",  image: imgHandball, color: "text-sky-600", accentHex: "#0284c7", ring: "hover:ring-sky-600" },
  { key: "CanchaFutsal",   label: "CANCHAS DE FUTSAL",    image: imgFutsal,   color: "text-orange-300",   accentHex: "#f97316", ring: "hover:ring-orange-300" },
  { key: "CanchaBochas",   label: "CANCHAS DE BOCHAS",    image: imgBochas,   color: "text-sky-700", accentHex: "#056196", ring: "hover:ring-sky-700" },
  { key: "CanchaMultiples", label: "SALÓN DE USOS MÚLTIPLES", image: imgSUM,   color: "text-yellow-600",     accentHex: "#c7910e", ring: "hover:ring-yellow-600" },
  { key: "Otros",          label: "OTRAS INSTALACIONES",  image: otros,       color: "text-slate-500",   accentHex: "#64748b", ring: "hover:ring-slate-400" },
];
